export class DriveApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'DriveApiError'
    this.status = status
  }
}

export interface DriveFileItem {
  id: string
  name: string
  mimeType: string
  modifiedTime?: string
  size?: string
  webViewLink?: string
  iconLink?: string
  description?: string
  trashed?: boolean
}

export interface DriveListResponse {
  files: DriveFileItem[]
  nextPageToken?: string
}

export interface DriveActivityEntry {
  timestamp: string
  action: string
  targetTitle: string
  actor: string
}

const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3'
const DRIVE_UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3'
const DRIVE_ACTIVITY_URL = 'https://driveactivity.googleapis.com/v2/activity:query'

async function parseError(res: Response): Promise<DriveApiError> {
  let msg = `Google Drive API error (${res.status})`
  try {
    const json = (await res.json()) as { error?: { message?: string } }
    if (json?.error?.message) msg = json.error.message
  } catch {
    // ignore non-JSON error bodies
  }
  return new DriveApiError(res.status, msg)
}

function escapeDriveQuery(raw: string): string {
  return raw.replace(/\\/g, '\\\\').replace(/'/g, "\\'")
}

export async function listDriveFiles(
  token: string,
  searchTerm = '',
  pageToken?: string,
  pageSize = 30
): Promise<DriveListResponse> {
  const filters: string[] = ['trashed = false']
  const trimmed = searchTerm.trim()
  if (trimmed) {
    filters.push(`name contains '${escapeDriveQuery(trimmed)}'`)
  }

  const params = new URLSearchParams({
    q: filters.join(' and '),
    pageSize: String(pageSize),
    orderBy: 'modifiedTime desc',
    fields: 'nextPageToken,files(id,name,mimeType,modifiedTime,size,webViewLink,iconLink,description,trashed)',
  })
  if (pageToken) params.set('pageToken', pageToken)

  const res = await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw await parseError(res)
  const data = (await res.json()) as DriveListResponse
  return {
    files: Array.isArray(data.files) ? data.files : [],
    nextPageToken: data.nextPageToken,
  }
}

export async function readDriveFileContent(
  token: string,
  file: DriveFileItem
): Promise<{ text: string; exportedMime: string; truncated: boolean }> {
  let url = `${DRIVE_API_BASE}/files/${encodeURIComponent(file.id)}?alt=media`
  let exportedMime = file.mimeType

  if (file.mimeType === 'application/vnd.google-apps.document') {
    exportedMime = 'text/plain'
    url = `${DRIVE_API_BASE}/files/${encodeURIComponent(file.id)}/export?mimeType=text/plain`
  } else if (file.mimeType === 'application/vnd.google-apps.spreadsheet') {
    exportedMime = 'text/csv'
    url = `${DRIVE_API_BASE}/files/${encodeURIComponent(file.id)}/export?mimeType=text/csv`
  } else if (file.mimeType === 'application/vnd.google-apps.presentation') {
    exportedMime = 'text/plain'
    url = `${DRIVE_API_BASE}/files/${encodeURIComponent(file.id)}/export?mimeType=text/plain`
  }

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw await parseError(res)
  const text = await res.text()
  return { text: text.slice(0, 120000), exportedMime, truncated: text.length > 120000 }
}

export async function createOrUploadDriveFile(
  token: string,
  name: string,
  content: string,
  mimeType = 'application/json',
  description = 'Sincronizado desde BELENTANI · NOIACORE LABS'
): Promise<DriveFileItem> {
  const boundary = `belentani_${Date.now().toString(16)}`
  const metadata = JSON.stringify({ name, mimeType, description })
  const body =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${metadata}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: ${mimeType}; charset=UTF-8\r\n\r\n` +
    `${content}\r\n` +
    `--${boundary}--`

  const res = await fetch(`${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body,
  })
  if (!res.ok) throw await parseError(res)
  return (await res.json()) as DriveFileItem
}

/**
 * Overwrite an existing file in Google Drive.
 * Callers MUST obtain explicit user confirmation before invoking this.
 */
export async function updateDriveFileContent(
  token: string,
  fileId: string,
  content: string,
  mimeType = 'text/plain'
): Promise<DriveFileItem> {
  const res = await fetch(
    `${DRIVE_UPLOAD_BASE}/files/${encodeURIComponent(fileId)}?uploadType=media&fields=id,name,mimeType,modifiedTime,size,webViewLink`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `${mimeType}; charset=UTF-8`,
      },
      body: content,
    }
  )
  if (!res.ok) throw await parseError(res)
  return (await res.json()) as DriveFileItem
}

/**
 * Move a file to trash (default) or permanently delete it.
 * Callers MUST obtain explicit user confirmation before invoking this.
 */
export async function trashOrDeleteDriveFile(
  token: string,
  fileId: string,
  permanent = false
): Promise<void> {
  if (permanent) {
    const res = await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (!res.ok) throw await parseError(res)
    return
  }
  const res = await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ trashed: true }),
  })
  if (!res.ok) throw await parseError(res)
}

export async function listDriveActivity(
  token: string,
  pageSize = 12
): Promise<DriveActivityEntry[]> {
  const res = await fetch(DRIVE_ACTIVITY_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ pageSize }),
  })
  if (!res.ok) throw await parseError(res)

  const data = (await res.json()) as {
    activities?: Array<{
      timestamp?: string
      timeRange?: { endTime?: string }
      primaryActionDetail?: Record<string, unknown>
      targets?: Array<{ driveItem?: { title?: string } }>
      actors?: Array<{ user?: { knownUser?: { personName?: string; isCurrentUser?: boolean } } }>
    }>
  }

  return (data.activities || []).map((a) => {
    const actionKey = Object.keys(a.primaryActionDetail || {})[0] || 'update'
    const known = a.actors?.[0]?.user?.knownUser
    return {
      timestamp: a.timestamp || a.timeRange?.endTime || '',
      action: actionKey.toUpperCase(),
      targetTitle: a.targets?.[0]?.driveItem?.title || 'Documento sin título',
      actor: known?.isCurrentUser ? 'Tú' : known?.personName || 'Colaborador',
    }
  })
}

export function isReadableDriveMime(mimeType: string): boolean {
  return (
    mimeType.startsWith('text/') ||
    mimeType === 'application/json' ||
    mimeType === 'application/xml' ||
    mimeType === 'application/javascript' ||
    mimeType === 'application/vnd.google-apps.document' ||
    mimeType === 'application/vnd.google-apps.spreadsheet' ||
    mimeType === 'application/vnd.google-apps.presentation'
  )
}

export function formatBytes(size?: string): string {
  const n = Number(size)
  if (!Number.isFinite(n) || n <= 0) return 'Doc'
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(2)} MB`
}
