'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { UI, type Lang } from '@/lib/i18n'

export type Slide = { url: string; caption: string | null }

type Props = {
  slides: Slide[]
  title: string
  lang: Lang
  /** Imagem em que o carrossel abre ou para a qual salta. */
  start?: number
  /** Só o carrossel ativo responde às setas do teclado. */
  active?: boolean
  fullscreen?: boolean
  onIndexChange?: (index: number) => void
  onImageClick: (index: number) => void
}

export default function ImageCarousel({ slides, title, lang, start = 0, active = true, fullscreen = false, onIndexChange, onImageClick }: Props) {
  const ui = UI[lang]
  const track = useRef<HTMLDivElement>(null)
  const thumbs = useRef<HTMLDivElement>(null)
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [index, setIndex] = useState(start)
  const last = slides.length - 1

  function goTo(target: number, smooth = true) {
    const el = track.current
    if (!el) return
    const next = Math.max(0, Math.min(last, target))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: next * el.clientWidth, behavior: smooth && !reduced ? 'smooth' : 'instant' })
    setIndex(next)
  }

  // Arrastar o dedo move a faixa direto; o índice acompanha quando ela para
  function handleScroll() {
    clearTimeout(settle.current)
    settle.current = setTimeout(() => {
      const el = track.current
      if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth))
    }, 90)
  }

  useEffect(() => {
    goTo(start, false)
    return () => clearTimeout(settle.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start])

  useEffect(() => {
    onIndexChange?.(index)
    const strip = thumbs.current
    const thumb = strip?.children[index] as HTMLElement | undefined
    if (strip && thumb) strip.scrollLeft = thumb.offsetLeft - strip.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
      if (!step) return
      e.preventDefault()
      goTo(index + step)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="carousel" data-fullscreen={fullscreen} role="group" aria-roledescription={lang === 'en' ? 'carousel' : 'carrossel'} aria-label={ui.projectImages}>
      <div className="carousel-stage">
        <div ref={track} className="carousel-track" onScroll={handleScroll}>
          {slides.map((slide, i) => (
            <button key={slide.url} type="button" tabIndex={i === index ? 0 : -1} aria-label={`${fullscreen ? ui.exitFullscreen : ui.enlarge}: ${slide.caption || title}`} onClick={() => onImageClick(i)}>
              <img src={slide.url} alt={slide.caption || title} />
            </button>
          ))}
        </div>
        {last > 0 && (
          <>
            <button type="button" className="carousel-arrow carousel-prev" aria-label={ui.previousImage} disabled={index === 0} onClick={() => goTo(index - 1)}>
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button type="button" className="carousel-arrow carousel-next" aria-label={ui.nextImage} disabled={index === last} onClick={() => goTo(index + 1)}>
              <ChevronRight size={20} aria-hidden />
            </button>
          </>
        )}
      </div>
      {last > 0 && (
        <div className="carousel-info">
          <span aria-live="polite">{slides[index].caption || title}</span>
          <span className="carousel-count">{index + 1} / {slides.length}</span>
        </div>
      )}
      {last > 0 && !fullscreen && (
        <div ref={thumbs} className="carousel-thumbs">
          {slides.map((slide, i) => (
            <button key={slide.url} type="button" aria-label={ui.goToImage(i + 1)} aria-current={i === index} onClick={() => goTo(i)}>
              <img src={slide.url} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
