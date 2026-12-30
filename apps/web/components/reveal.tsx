'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

type Props = {
  children: React.ReactNode
  delay?: number
}

// A animação de entrada vale só na primeira página aberta. Ao trocar de idioma, o conteúdo já aparece pronto.
let firstPageLoaded = false

export default function Reveal({ children, delay = 0 }: Props) {
  const ref = useRef(null)
  const [skip] = useState(firstPageLoaded)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => { firstPageLoaded = true }, [])

  return (
    <motion.div
      ref={ref}
      initial={skip ? false : { opacity: 0, y: 40 }}
      animate={skip || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
