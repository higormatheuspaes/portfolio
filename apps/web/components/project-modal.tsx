'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import ImageCarousel, { type Slide } from '@/components/image-carousel'
import ProjectDetails from '@/components/project-details'
import ProjectLinks from '@/components/project-links'
import { UI, type Lang } from '@/lib/i18n'
import type { Project } from '@/app/projects/projects-grid'

type DialogProps = { className: string; label: string; closeLabel: string; onClose: () => void; children: ReactNode }

// <dialog> nativo: prende o foco, fecha no Esc e devolve o foco ao card
function Dialog({ className, label, closeLabel, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])

  return (
    <dialog ref={ref} className={className} aria-label={label} onClose={(e) => { if (e.target === ref.current) onClose() }} onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
      <button type="button" className="dialog-close" aria-label={closeLabel} onClick={() => ref.current?.close()}>✕</button>
      {children}
    </dialog>
  )
}

export default function ProjectModal({ project, lang, onClose }: { project: Project; lang: Lang; onClose: () => void }) {
  const ui = UI[lang]
  const [start, setStart] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const current = useRef(0)
  const slides: Slide[] = [...(project.image_url ? [{ url: project.image_url, caption: null }] : []), ...project.images]

  return (
    <>
      <Dialog className="project-dialog" label={project.title} closeLabel={ui.close} onClose={onClose}>
        {slides.length > 0 && (
          <ImageCarousel slides={slides} title={project.title} lang={lang} start={start} active={!fullscreen} onImageClick={(i) => { setStart(i); setFullscreen(true) }} />
        )}
        <div style={{ padding: '24px' }}>
          <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '20px', color: 'var(--text)', marginBottom: '16px', paddingRight: slides.length ? 0 : '40px' }}>{project.title}</h3>
          <ProjectDetails description={project.description} features={project.features} stack={project.stack} lang={lang} />
          <ProjectLinks project={project} lang={lang} />
        </div>
      </Dialog>

      {fullscreen && (
        <Dialog className="fullscreen-dialog" label={project.title} closeLabel={ui.exitFullscreen} onClose={() => { setStart(current.current); setFullscreen(false) }}>
          <ImageCarousel slides={slides} title={project.title} lang={lang} start={start} fullscreen onIndexChange={(i) => { current.current = i }} onImageClick={() => { setStart(current.current); setFullscreen(false) }} />
        </Dialog>
      )}
    </>
  )
}
