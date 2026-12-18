import { useCallback, useEffect, useRef, useState } from 'react'
import {
  DRIVE_SCOPES,
  clearAccessTokenCache,
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
  type DriveAuthUser,
} from '../drive/firebaseAuth'
import {
  DriveApiError,
  createOrUploadDriveFile,
  formatBytes,
  isReadableDriveMime,
  listDriveActivity,
  listDriveFiles,
  readDriveFileContent,
  trashOrDeleteDriveFile,
  updateDriveFileContent,
  type DriveActivityEntry,
  type DriveFileItem,
} from '../drive/driveClient'
import { useUniverse } from '../state/universe'
import { compileFullNarrationText } from '../data/narrationScript'
import { BELENTANI_LORE_DOSSIERS, NOIACORE_PROJECTS } from '../data/noiacore_lore'

type PendingAction =
  | { type: 'trash'; file: DriveFileItem; permanent: boolean }
  | { type: 'overwrite'; file: DriveFileItem; nextContent: string; mimeType: string }

function GoogleSignInButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      className="gsi-material-button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Sign in with Google"
    >
      <div className="gsi-material-button-state" />
      <div className="gsi-material-button-content-wrapper">
        <div className="gsi-material-button-icon">
          <svg
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            style={{ display: 'block' }}
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
            <path fill="none" d="M0 0h48v48H0z" />
          </svg>
        </div>
        <span className="gsi-material-button-contents">Sign in with Google</span>
        <span style={{ display: 'none' }}>Sign in with Google</span>
      </div>
    </button>
  )
}

export function DriveVault() {
  const toast = useUniverse((s) => s.toast)
  const injectedDriveLore = useUniverse((s) => s.injectedDriveLore)
  const addInjectedDriveLore = useUniverse((s) => s.addInjectedDriveLore)
  const clearInjectedDriveLore = useUniverse((s) => s.clearInjectedDriveLore)

  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [needsAuth, setNeedsAuth] = useState(true)
  const [authBusy, setAuthBusy] = useState(false)
  const [user, setUser] = useState<DriveAuthUser | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const [query, setQuery] = useState('')
  const [files, setFiles] = useState<DriveFileItem[]>([])
  const [nextPageToken, setNextPageToken] = useState<string | undefined>()
  const [loadingFiles, setLoadingFiles] = useState(false)

  const [selectedFile, setSelectedFile] = useState<DriveFileItem | null>(null)
  const [fileContent, setFileContent] = useState('')
  const [fileMime, setFileMime] = useState('text/plain')
  const [loadingContent, setLoadingContent] = useState(false)
  const [readComplete, setReadComplete] = useState(false)
  const [fileTruncated, setFileTruncated] = useState(false)
  const readSequence = useRef(0)
  const listSequence = useRef(0)
  const [isEditing, setIsEditing] = useState(false)
  const [draftContent, setDraftContent] = useState('')

  const [showActivity, setShowActivity] = useState(false)
  const [activity, setActivity] = useState<DriveActivityEntry[]>([])
  const [loadingActivity, setLoadingActivity] = useState(false)

  const [htmlPreviewOpen, setHtmlPreviewOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null)
  const [mutating, setMutating] = useState(false)

  const handleApiError = useCallback(
    (err: unknown) => {
      if (err instanceof DriveApiError && err.status === 401) {
        clearAccessTokenCache()
        setNeedsAuth(true)
        setErrorMsg('Tu sesión de Google Drive expiró. Inicia sesión de nuevo.')
        return
      }
      const message = err instanceof Error ? err.message : 'Error comunicándose con Google Drive.'
      setErrorMsg(message)
      toast(message, 'warn')
    },
    [toast]
  )

  const fetchFiles = useCallback(
    async (searchText: string, appendToken?: string) => {
      const token = getAccessToken()
      if (!token) {
        setNeedsAuth(true)
        return
      }
      const request = ++listSequence.current
      setLoadingFiles(true)
      setErrorMsg(null)
      try {
        const res = await listDriveFiles(token, searchText, appendToken)
        if (request !== listSequence.current || token !== getAccessToken()) return
        setFiles((prev) => (appendToken ? [...prev, ...res.files] : res.files))
        setNextPageToken(res.nextPageToken)
      } catch (err) {
        if (request === listSequence.current && token === getAccessToken()) handleApiError(err)
      } finally {
        if (request === listSequence.current) setLoadingFiles(false)
      }
    },
    [handleApiError]
  )

  useEffect(() => {
    const unsub = initAuth((authUser, hasToken) => {
      setUser(authUser)
      setNeedsAuth(!authUser || !hasToken)
      setIsCheckingAuth(false)
      if (authUser && hasToken) {
        void fetchFiles('')
      }
    })
    return () => {
      ++readSequence.current
      ++listSequence.current
      unsub()
    }
  }, [fetchFiles])

  const onSignIn = async () => {
    setAuthBusy(true)
    setErrorMsg(null)
    try {
      const { user: signedUser } = await googleSignIn()
      setUser(signedUser)
      setNeedsAuth(false)
      toast('Google Drive Vault conectado', 'ok')
      await fetchFiles(query)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo completar el inicio de sesión.'
      setErrorMsg(msg)
      toast(msg, 'warn')
    } finally {
      setAuthBusy(false)
    }
  }

  const onSignOut = async () => {
    ++readSequence.current
    ++listSequence.current
    await logout()
    clearInjectedDriveLore()
    setPendingAction(null)
    setReadComplete(false)
    setFileTruncated(false)
    setDraftContent('')
    setLoadingContent(false)
    setLoadingFiles(false)
    setNextPageToken(undefined)
    setIsEditing(false)
    setHtmlPreviewOpen(false)
    setUser(null)
    setNeedsAuth(true)
    setFiles([])
    setSelectedFile(null)
    setFileContent('')
    setActivity([])
    setShowActivity(false)
    toast('Sesión de Google Drive cerrada', 'info')
  }

  const openFile = async (file: DriveFileItem) => {
    const request = ++readSequence.current
    setSelectedFile(file)
    setFileContent('')
    setDraftContent('')
    setFileMime(file.mimeType)
    setReadComplete(false)
    setFileTruncated(false)
    setLoadingContent(false)
    setIsEditing(false)
    setHtmlPreviewOpen(false)
    if (!isReadableDriveMime(file.mimeType)) {
      setFileContent('')
      setFileMime(file.mimeType)
      return
    }
    const token = getAccessToken()
    if (!token) {
      setNeedsAuth(true)
      return
    }
    setLoadingContent(true)
    setErrorMsg(null)
    try {
      const { text, exportedMime, truncated } = await readDriveFileContent(token, file)
      if (request !== readSequence.current || token !== getAccessToken()) return
      setReadComplete(true)
      setFileTruncated(truncated)
      setFileContent(text)
      setDraftContent(text)
      setFileMime(exportedMime)
    } catch (err) {
      if (request === readSequence.current && token === getAccessToken()) handleApiError(err)
    } finally {
      if (request === readSequence.current) setLoadingContent(false)
    }
  }

  const uploadGalaxySnapshot = async () => {
    const token = getAccessToken()
    if (!token) {
      setNeedsAuth(true)
      return
    }
    setMutating(true)
    try {
      const st = useUniverse.getState()
      const snapshot = {
        app: 'BELENTANI · OMEGA · NOIACORE LABS',
        exportedAt: new Date().toISOString(),
        edition: st.edition,
        palette: st.palette,
        tuningHz: st.tuningHz,
        galaxy: st.galaxy,
        sim: st.sim,
        fx: st.fx,
        cam: st.cam,
        pentada: st.pentada,
        ghostFound: st.ghostFound,
        noiacoreProjects: NOIACORE_PROJECTS.map((p) => p.title),
        loreDossiers: BELENTANI_LORE_DOSSIERS.map((d) => d.title),
      }
      const created = await createOrUploadDriveFile(
        token,
        `belentani-omega-snapshot-${new Date().toISOString().slice(0, 10)}.json`,
        JSON.stringify(snapshot, null, 2),
        'application/json'
      )
      toast(`Snapshot subido: ${created.name}`, 'ok')
      await fetchFiles(query)
    } catch (err) {
      handleApiError(err)
    } finally {
      setMutating(false)
    }
  }

  const uploadVoiceScript = async () => {
    const token = getAccessToken()
    if (!token) {
      setNeedsAuth(true)
      return
    }
    setMutating(true)
    try {
      const created = await createOrUploadDriveFile(
        token,
        `belentani-zion-voice-script-${new Date().toISOString().slice(0, 10)}.txt`,
        compileFullNarrationText(),
        'text/plain'
      )
      toast(`Guión guardado en Drive: ${created.name}`, 'ok')
      await fetchFiles(query)
    } catch (err) {
      handleApiError(err)
    } finally {
      setMutating(false)
    }
  }

  const loadActivity = async () => {
    const nextShow = !showActivity
    setShowActivity(nextShow)
    if (!nextShow) return
    const token = getAccessToken()
    if (!token) {
      setNeedsAuth(true)
      return
    }
    setLoadingActivity(true)
    try {
      const items = await listDriveActivity(token, 14)
      setActivity(items)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoadingActivity(false)
    }
  }

  const executeConfirmedAction = async () => {
    if (!pendingAction) return
    const token = getAccessToken()
    if (!token) {
      setPendingAction(null)
      setNeedsAuth(true)
      return
    }
    setMutating(true)
    try {
      if (pendingAction.type === 'trash') {
        await trashOrDeleteDriveFile(token, pendingAction.file.id, pendingAction.permanent)
        toast(
          pendingAction.permanent
            ? `Archivo eliminado: ${pendingAction.file.name}`
            : `Movido a la papelera: ${pendingAction.file.name}`,
          'ok'
        )
        if (selectedFile?.id === pendingAction.file.id) {
          setSelectedFile(null)
          setFileContent('')
        }
        await fetchFiles(query)
      } else if (pendingAction.type === 'overwrite') {
        const updated = await updateDriveFileContent(
          token,
          pendingAction.file.id,
          pendingAction.nextContent,
          pendingAction.mimeType
        )
        setFileContent(pendingAction.nextContent)
        setIsEditing(false)
        toast(`Archivo actualizado en Drive: ${updated.name}`, 'ok')
        await fetchFiles(query)
      }
    } catch (err) {
      handleApiError(err)
    } finally {
      setMutating(false)
      setPendingAction(null)
    }
  }

  if (isCheckingAuth) {
    return (
      <div className="obsidian-glass drive-vault-card">
        <span className="mono" style={{ fontSize: 11, color: '#ff2b45', letterSpacing: '0.18em' }}>
          VERIFICANDO SESIÓN · GOOGLE DRIVE
        </span>
        <div className="drive-skeleton" />
        <div className="drive-skeleton" style={{ width: '70%' }} />
      </div>
    )
  }

  if (needsAuth) {
    return (
      <div className="obsidian-glass drive-vault-card">
        <span className="mono" style={{ fontSize: 11, color: '#ff0024', letterSpacing: '0.2em' }}>
          NOIACORE VAULT · GOOGLE DRIVE OAUTH 2.0
        </span>
        <h2 style={{ margin: 0, fontSize: 22, color: '#ffffff', letterSpacing: '0.04em' }}>
          Conecta tu Google Drive
        </h2>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#ddc7cb', maxWidth: '64ch' }}>
          Esta integración accede a tu <strong>Google Drive</strong> con tu permiso explícito para buscar y leer
          documentos de lore (<em>The Judas Experience</em>, <em>Omega</em>, <em>Zion</em>, HTML de <em>NOIACORE</em>),
          consultar la actividad reciente y guardar copias de seguridad de la galaxia o del guión de voz.
          Los tokens se mantienen solo en memoria de sesión (nunca se guardan en disco).
        </p>

        <div className="drive-scope-note mono">
          <span>SCOPES SOLICITADOS: {DRIVE_SCOPES.length} permisos de Drive</span>
          <span>SEGURIDAD: Confirmación obligatoria antes de sobrescribir o eliminar archivos.</span>
        </div>

        {errorMsg && (
          <div className="drive-error mono" role="alert">
            {errorMsg}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginTop: 4 }}>
          <GoogleSignInButton onClick={onSignIn} disabled={authBusy} />
          {authBusy && (
            <span className="mono" style={{ fontSize: 11, color: '#ff526b' }}>
              Abriendo ventana de Google...
            </span>
          )}
        </div>
      </div>
    )
  }

  const canEdit = Boolean(readComplete && !fileTruncated && selectedFile &&
    !selectedFile.mimeType.startsWith('application/vnd.google-apps.'))
  const isHtmlFile =
    selectedFile &&
    (selectedFile.mimeType === 'text/html' || selectedFile.name.toLowerCase().endsWith('.html'))

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {/* Account & Actions Bar */}
      <div className="obsidian-glass drive-vault-header">
        <div style={{ display: 'grid', gap: 3 }}>
          <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.18em', color: '#ff0024' }}>
            GOOGLE DRIVE VAULT · CONECTADO
          </span>
          <strong style={{ fontSize: 15, color: '#ffffff' }}>
            {user?.displayName || user?.email || 'Cuenta Google'}
            {user?.email && user?.displayName ? (
              <span className="mono" style={{ fontSize: 11, color: '#b89ea3', marginLeft: 8 }}>
                {user.email}
              </span>
            ) : null}
          </strong>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className="voyage-btn mono"
            onClick={uploadGalaxySnapshot}
            disabled={mutating}
          >
            ↑ Snapshot Galaxia
          </button>
          <button
            type="button"
            className="voyage-btn mono"
            onClick={uploadVoiceScript}
            disabled={mutating}
          >
            ↑ Guión Voz
          </button>
          <button
            type="button"
            className="voyage-btn mono"
            data-active={showActivity ? 'true' : 'false'}
            onClick={loadActivity}
          >
            Actividad
          </button>
          <button type="button" className="voyage-btn mono" onClick={onSignOut}>
            Salir
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="drive-error mono" role="alert">
          {errorMsg}
        </div>
      )}

      {/* Search Bar */}
      <form
        className="obsidian-glass drive-search-row"
        onSubmit={(e) => {
          e.preventDefault()
          void fetchFiles(query)
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar en Google Drive: judas, omega, zion, noiacore, html..."
          className="drive-input mono"
        />
        <button type="submit" className="voyage-btn mono" disabled={loadingFiles}>
          {loadingFiles ? 'Buscando...' : 'Buscar'}
        </button>
        <button
          type="button"
          className="voyage-btn mono"
          onClick={() => {
            setQuery('')
            void fetchFiles('')
          }}
        >
          Recargar
        </button>
      </form>

      {/* Drive Activity Feed */}
      {showActivity && (
        <div className="obsidian-glass" style={{ padding: 16, borderRadius: 12, display: 'grid', gap: 10 }}>
          <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: '#ff3352' }}>
            HISTORIAL RECIENTE · DRIVE ACTIVITY API
          </span>
          {loadingActivity ? (
            <div className="drive-skeleton" />
          ) : activity.length === 0 ? (
            <p style={{ margin: 0, fontSize: 13, color: '#bda4a8' }}>No hay actividad reciente disponible.</p>
          ) : (
            <div style={{ display: 'grid', gap: 6 }}>
              {activity.map((ev, i) => (
                <div
                  key={`${ev.timestamp}-${i}`}
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10,
                    fontSize: 11,
                    color: '#e5d4d7',
                    borderBottom: '1px solid rgba(255,0,36,0.14)',
                    paddingBottom: 6,
                    flexWrap: 'wrap',
                  }}
                >
                  <span>
                    <strong style={{ color: '#ff2b45' }}>{ev.action}</strong> · {ev.targetTitle}
                  </span>
                  <span style={{ color: '#9c8388' }}>
                    {ev.actor} {ev.timestamp ? `· ${ev.timestamp.slice(0, 10)}` : ''}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Split File Browser + Reader */}
      <div className="drive-split-grid">
        <div className="obsidian-glass drive-list-pane">
          <div className="mono" style={{ fontSize: 10.5, color: '#ff3352', letterSpacing: '0.16em' }}>
            ARCHIVOS ({files.length})
          </div>

          {loadingFiles && files.length === 0 ? (
            <div style={{ display: 'grid', gap: 8 }}>
              <div className="drive-skeleton" />
              <div className="drive-skeleton" />
              <div className="drive-skeleton" />
            </div>
          ) : files.length === 0 ? (
            <p style={{ margin: 0, fontSize: 13, color: '#c4abb0' }}>
              No se encontraron archivos en tu Google Drive para esta búsqueda.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 6, maxHeight: 420, overflowY: 'auto' }}>
              {files.map((f) => {
                const active = selectedFile?.id === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    className="edition-item"
                    data-active={active ? 'true' : 'false'}
                    onClick={() => void openFile(f)}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#ffffff', wordBreak: 'break-word' }}>
                      {f.name}
                    </span>
                    <span className="mono" style={{ fontSize: 10, color: '#b89ea3' }}>
                      {formatBytes(f.size)} · {f.modifiedTime ? f.modifiedTime.slice(0, 10) : 'Sin fecha'}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {nextPageToken && (
            <button
              type="button"
              className="voyage-btn mono"
              disabled={loadingFiles}
              onClick={() => void fetchFiles(query, nextPageToken)}
            >
              Cargar más
            </button>
          )}
        </div>

        <div className="obsidian-glass drive-reader-pane">
          {!selectedFile ? (
            <div style={{ display: 'grid', gap: 8 }}>
              <span className="mono" style={{ fontSize: 10.5, color: '#ff3352', letterSpacing: '0.16em' }}>
                INSPECTOR &amp; EXTRACTOR DE LORE
              </span>
              <p style={{ margin: 0, fontSize: 13.5, color: '#c8b0b5', lineHeight: 1.55 }}>
                Selecciona cualquier documento, texto, JSON o HTML de tu Google Drive para leer su contenido,
                inyectarlo en la sesión de lore o editarlo con confirmación explícita.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ display: 'grid', gap: 2 }}>
                  <span className="mono" style={{ fontSize: 10, color: '#ff2b45' }}>
                    {selectedFile.mimeType}
                  </span>
                  <strong style={{ fontSize: 16, color: '#ffffff', wordBreak: 'break-word' }}>
                    {selectedFile.name}
                  </strong>
                </div>

                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  {selectedFile.webViewLink && (
                    <a
                      href={selectedFile.webViewLink}
                      target="_blank"
                      rel="noreferrer"
                      className="voyage-btn mono"
                    >
                      Drive ↗
                    </a>
                  )}
                  <button
                    type="button"
                    className="voyage-btn mono"
                    onClick={() =>
                      setPendingAction({ type: 'trash', file: selectedFile, permanent: false })
                    }
                  >
                    Papelera
                  </button>
                </div>
              </div>

              {loadingContent ? (
                <div style={{ display: 'grid', gap: 8 }}>
                  <div className="drive-skeleton" />
                  <div className="drive-skeleton" style={{ width: '85%' }} />
                </div>
              ) : !isReadableDriveMime(selectedFile.mimeType) ? (
                <p style={{ margin: 0, fontSize: 13, color: '#cbb2b6' }}>
                  Este tipo de archivo binario no se previsualiza como texto plano. Puedes abrirlo directamente en
                  Google Drive con el botón <strong>Drive ↗</strong>.
                </p>
              ) : !readComplete ? (
                <p role="status">No se pudo cargar el contenido. Selecciona de nuevo el archivo.</p>
              ) : (
                <>
                  {!canEdit && (
                    <p role="status">
                      {fileTruncated ? 'Vista parcial: la edición está desactivada para no perder contenido.' :
                        'Exportación de lectura: edita el documento original en Google Drive.'}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="voyage-btn mono"
                      onClick={() => {
                        addInjectedDriveLore({
                          title: selectedFile.name,
                          content: fileContent.slice(0, 12000),
                          mimeType: fileMime,
                          loadedAt: Date.now(),
                        })
                        toast(`Lore inyectado: ${selectedFile.name}`, 'ok')
                      }}
                    >
                      + Inyectar en Lore
                    </button>

                    {isHtmlFile && (
                      <button
                        type="button"
                        className="voyage-btn mono"
                        data-active={htmlPreviewOpen ? 'true' : 'false'}
                        onClick={() => setHtmlPreviewOpen((v) => !v)}
                      >
                        {htmlPreviewOpen ? 'Ver código' : 'Abrir HTML en Visor'}
                      </button>
                    )}

                    <button
                      type="button"
                      className="voyage-btn mono"
                      disabled={!canEdit}
                      data-active={isEditing ? 'true' : 'false'}
                      onClick={() => {
                        setIsEditing((v) => !v)
                        setDraftContent(fileContent)
                      }}
                    >
                      {isEditing ? 'Cancelar edición' : 'Editar'}
                    </button>

                    {isEditing && canEdit && (
                      <button
                        type="button"
                        className="voyage-btn mono"
                        data-active="true"
                        onClick={() =>
                          setPendingAction({
                            type: 'overwrite',
                            file: selectedFile,
                            nextContent: draftContent,
                            mimeType: fileMime,
                          })
                        }
                      >
                        Guardar en Drive
                      </button>
                    )}
                  </div>

                  {htmlPreviewOpen && isHtmlFile ? (
                    <iframe
                      title={`Vista previa HTML: ${selectedFile.name}`}
                      sandbox=""
                      srcDoc={`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'">${fileContent}`}
                      style={{
                        width: '100%',
                        height: 360,
                        border: '1px solid rgba(255,0,36,0.38)',
                        borderRadius: 10,
                        background: '#000',
                      }}
                    />
                  ) : isEditing ? (
                    <textarea
                      value={draftContent}
                      onChange={(e) => setDraftContent(e.target.value)}
                      rows={14}
                      className="drive-textarea mono"
                    />
                  ) : (
                    <pre className="drive-pre mono">{fileContent || '(Archivo vacío)'}</pre>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Injected Drive Lore Session Memory */}
      {injectedDriveLore.length > 0 && (
        <div className="obsidian-glass" style={{ padding: 16, borderRadius: 12, display: 'grid', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: '#ff0024' }}>
              FRAGMENTOS INYECTADOS EN SESIÓN ({injectedDriveLore.length})
            </span>
            <button type="button" className="voyage-btn mono" onClick={clearInjectedDriveLore}>
              Limpiar memoria
            </button>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {injectedDriveLore.map((item, idx) => (
              <div
                key={`${item.title}-${item.loadedAt}-${idx}`}
                style={{
                  border: '1px solid rgba(255,0,36,0.24)',
                  borderRadius: 10,
                  padding: 12,
                  background: '#040001',
                  display: 'grid',
                  gap: 6,
                }}
              >
                <strong style={{ fontSize: 13.5, color: '#ffffff' }}>{item.title}</strong>
                <pre className="drive-pre mono" style={{ maxHeight: 160 }}>
                  {item.content}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Explicit Confirmation Modal for destructive/mutating Drive calls */}
      {pendingAction && (
        <div className="confirm-modal-scrim" role="dialog" aria-modal="true">
          <div className="obsidian-glass confirm-modal-box">
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.18em', color: '#ff0024' }}>
              CONFIRMACIÓN REQUERIDA · GOOGLE DRIVE
            </span>
            <h3 style={{ margin: 0, fontSize: 18, color: '#ffffff' }}>
              {pendingAction.type === 'trash'
                ? '¿Mover este archivo a la papelera de Drive?'
                : '¿Sobrescribir el contenido en Google Drive?'}
            </h3>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: '#dcc6ca' }}>
              Archivo: <strong>{pendingAction.file.name}</strong>. Esta acción modificará directamente tu cuenta de
              Google Drive.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
              <button
                type="button"
                className="voyage-btn mono"
                disabled={mutating}
                onClick={() => setPendingAction(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="voyage-btn mono"
                data-active="true"
                disabled={mutating}
                onClick={executeConfirmedAction}
              >
                {mutating
                  ? 'Procesando...'
                  : pendingAction.type === 'trash'
                    ? 'Confirmar Papelera'
                    : 'Confirmar Guardado'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
