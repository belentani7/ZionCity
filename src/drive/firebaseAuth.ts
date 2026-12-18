import { initializeApp, getApps, getApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth'
import firebaseConfig from '../../firebase-applet-config.json'

/**
 * Exact 13 Google Drive OAuth scopes provisioned via set_up_oauth
 * on project gen-lang-client-0340036733.
 */
export const DRIVE_SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.activity',
  'https://www.googleapis.com/auth/drive.activity.readonly',
  'https://www.googleapis.com/auth/drive.appdata',
  'https://www.googleapis.com/auth/drive.apps.readonly',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.install',
  'https://www.googleapis.com/auth/drive.meet.readonly',
  'https://www.googleapis.com/auth/drive.metadata',
  'https://www.googleapis.com/auth/drive.metadata.readonly',
  'https://www.googleapis.com/auth/drive.photos.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/drive.scripts',
] as const

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
const auth = getAuth(app)

const provider = new GoogleAuthProvider()
for (const scope of DRIVE_SCOPES) {
  provider.addScope(scope)
}
provider.setCustomParameters({
  prompt: 'select_account',
})

// Strictly in-memory OAuth access token cache (never localStorage or sessionStorage)
let cachedAccessToken: string | null = null
let cachedTokenExpiryMs = 0

export interface DriveAuthUser {
  uid: string
  displayName: string | null
  email: string | null
  photoURL: string | null
}

function mapUser(u: User): DriveAuthUser {
  return {
    uid: u.uid,
    displayName: u.displayName,
    email: u.email,
    photoURL: u.photoURL,
  }
}

export function clearAccessTokenCache(): void {
  cachedAccessToken = null
  cachedTokenExpiryMs = 0
}

export function getCachedAccessToken(): string | null {
  if (!cachedAccessToken) return null
  if (Date.now() >= cachedTokenExpiryMs) {
    clearAccessTokenCache()
    return null
  }
  return cachedAccessToken
}

export function initAuth(cb: (user: DriveAuthUser | null, hasToken: boolean) => void): () => void {
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      clearAccessTokenCache()
      cb(null, false)
      return
    }
    cb(mapUser(user), Boolean(getCachedAccessToken()))
  })
}

export async function googleSignIn(): Promise<{ user: DriveAuthUser; accessToken: string }> {
  const result = await signInWithPopup(auth, provider)
  const credential = GoogleAuthProvider.credentialFromResult(result)
  const token = credential?.accessToken
  if (!token) {
    throw new Error('No se recibió un token de acceso de Google Drive.')
  }
  cachedAccessToken = token
  // Standard Google OAuth access token TTL (~55 min safety margin)
  cachedTokenExpiryMs = Date.now() + 55 * 60 * 1000
  return { user: mapUser(result.user), accessToken: token }
}

export function getAccessToken(): string | null {
  return getCachedAccessToken()
}

export async function logout(): Promise<void> {
  clearAccessTokenCache()
  await signOut(auth)
}
