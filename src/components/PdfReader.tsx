import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, LoaderCircle, Minus, Plus, X } from 'lucide-react'
import * as pdfjs from 'pdfjs-dist'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import type { Resource } from '../data/courses'

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

interface PdfReaderProps {
  resource: Resource | null
  onClose: () => void
}

const MIN_ZOOM = 0.6
const MAX_ZOOM = 3
const ZOOM_STEP = 0.25

/**
 * Lecteur PDF intégré (modale plein écran) basé sur pdf.js.
 * Une page affichée à la fois, navigation clavier, zoom, téléchargement.
 */
export default function PdfReader({ resource, onClose }: PdfReaderProps) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [numPages, setNumPages] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const pdfUrl = resource?.url ?? null

  useEffect(() => {
    if (!pdfUrl) {
      setDoc(null)
      setStatus('idle')
      setNumPages(0)
      setPageNumber(1)
      return
    }

    let cancelled = false
    setStatus('loading')
    setDoc(null)
    setNumPages(0)
    setPageNumber(1)
    setZoom(1)

    const loadingTask = pdfjs.getDocument({ url: pdfUrl })
    loadingTask.promise
      .then((loaded) => {
        if (cancelled) {
          void loaded.loadingTask.destroy()
          return
        }
        setDoc(loaded)
        setNumPages(loaded.numPages)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (cancelled || (error instanceof Error && error.name === 'RenderingCancelledException')) {
          return
        }
        console.error('Impossible de charger le PDF', error)
        setStatus('error')
      })

    return () => {
      cancelled = true
      void loadingTask.destroy()
    }
  }, [pdfUrl])

  // Verrouille le scroll de la page et écoute la touche Échap
  useEffect(() => {
    if (!resource) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [resource, onClose])

  // Navigation clavier (flèches)
  useEffect(() => {
    if (!resource) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') setPageNumber((p) => Math.min(numPages || 1, p + 1))
      if (event.key === 'ArrowLeft') setPageNumber((p) => Math.max(1, p - 1))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [resource, numPages])

  // Rend la page courante dans le canvas
  useEffect(() => {
    if (!doc) return
    let cancelled = false
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null

    const render = async () => {
      try {
        const page = await doc.getPage(pageNumber)
        if (cancelled) return
        const canvas = canvasRef.current
        const context = canvas?.getContext('2d')
        if (!canvas || !context) return

        const baseViewport = page.getViewport({ scale: 1 })
        const containerWidth = scrollRef.current?.clientWidth ?? 900
        const fitScale = Math.min(
          (containerWidth - 32) / baseViewport.width,
          (window.innerHeight * 0.72) / baseViewport.height,
        )
        const viewport = page.getViewport({ scale: Math.max(0.4, fitScale) * zoom })
        const ratio = window.devicePixelRatio || 1

        canvas.width = Math.floor(viewport.width * ratio)
        canvas.height = Math.floor(viewport.height * ratio)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        renderTask = page.render({
          canvas,
          canvasContext: context,
          viewport,
          transform: ratio !== 1 ? [ratio, 0, 0, ratio, 0, 0] : undefined,
        })
        await renderTask.promise
        if (!cancelled) scrollRef.current?.scrollTo({ top: 0 })
      } catch (error: unknown) {
        if (error instanceof Error && error.name === 'RenderingCancelledException') return
        console.error('Impossible de rendre la page', error)
      }
    }

    void render()

    return () => {
      cancelled = true
      renderTask?.cancel()
    }
  }, [doc, pageNumber, zoom])

  const changePage = useCallback(
    (target: number) => setPageNumber(() => Math.min(numPages || 1, Math.max(1, target))),
    [numPages],
  )

  if (!resource) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 p-0 backdrop-blur-sm sm:p-5"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Lecteur PDF — ${resource.title}`}
        className="flex h-full w-full max-w-5xl animate-fade-up flex-col overflow-hidden border border-white/[0.08] bg-ink-900 shadow-[0_30px_80px_-20px_rgb(0_0_0_/_0.9)] sm:h-[92vh] sm:rounded-2xl"
      >
        {/* Barre d'outils */}
        <div className="flex items-center gap-2 border-b border-white/[0.07] bg-ink-850/80 px-3 py-2.5 sm:gap-3 sm:px-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-mist-50">{resource.title}</p>
            <p className="text-[11px] uppercase tracking-wider text-mist-500">
              PDF · {status === 'ready' || status === 'loading' ? `${numPages || '…'} page${numPages > 1 ? 's' : ''}` : resource.kind}
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-ink-950/50 p-0.5">
            <button
              type="button"
              onClick={() => changePage(pageNumber - 1)}
              disabled={pageNumber <= 1 || status !== 'ready'}
              aria-label="Page précédente"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-mist-300 transition-colors hover:bg-white/[0.06] hover:text-mist-50 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-14 text-center text-xs tabular-nums text-mist-300">
              {pageNumber} / {numPages || '…'}
            </span>
            <button
              type="button"
              onClick={() => changePage(pageNumber + 1)}
              disabled={pageNumber >= numPages || status !== 'ready'}
              aria-label="Page suivante"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-mist-300 transition-colors hover:bg-white/[0.06] hover:text-mist-50 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="hidden items-center gap-1 rounded-lg border border-white/10 bg-ink-950/50 p-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, +(z - ZOOM_STEP).toFixed(2)))}
              disabled={status !== 'ready'}
              aria-label="Zoom arrière"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-mist-300 transition-colors hover:bg-white/[0.06] hover:text-mist-50 disabled:opacity-30"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-12 text-center text-xs tabular-nums text-mist-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, +(z + ZOOM_STEP).toFixed(2)))}
              disabled={status !== 'ready'}
              aria-label="Zoom avant"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-mist-300 transition-colors hover:bg-white/[0.06] hover:text-mist-50 disabled:opacity-30"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href={resource.url}
            download
            aria-label="Télécharger le PDF"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-mist-300 transition-colors hover:border-cyan-accent/40 hover:text-cyan-accent"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer le lecteur"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-mist-300 transition-colors hover:border-coral/50 hover:text-coral"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Zone de lecture */}
        <div
          ref={scrollRef}
          className="relative flex-1 overflow-auto bg-ink-950/60 p-4 sm:p-6"
          tabIndex={0}
          aria-label={`Contenu du document ${resource.title}`}
        >
          {status === 'loading' && (
            <div className="flex h-full min-h-60 flex-col items-center justify-center gap-3 text-mist-400">
              <LoaderCircle className="h-6 w-6 animate-spin text-cyan-accent" aria-hidden="true" />
              <p className="text-sm">Chargement du document…</p>
            </div>
          )}

          {status === 'error' && (
            <div className="flex h-full min-h-60 flex-col items-center justify-center gap-2 text-center">
              <p className="text-sm font-medium text-mist-200">Impossible d&apos;afficher ce PDF</p>
              <p className="text-sm text-mist-400">
                Tu peux l&apos;ouvrir directement :{' '}
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-accent underline underline-offset-4"
                >
                  ouvrir le fichier
                </a>
              </p>
            </div>
          )}

          <canvas
            ref={canvasRef}
            className={[
              'mx-auto rounded-lg bg-white shadow-[0_12px_40px_-12px_rgb(0_0_0_/_0.8)] transition-opacity duration-200',
              status === 'ready' ? 'opacity-100' : 'opacity-0',
              status === 'error' ? 'hidden' : '',
            ].join(' ')}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  )
}
