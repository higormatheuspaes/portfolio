import { ImageResponse } from 'next/og'

export const alt = 'Higor Matheus Paes, Desenvolvedor Full Stack'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 96px', background: '#111113', color: '#F0EEEB', borderLeft: '16px solid #E8935A' }}>
        <div style={{ fontSize: 36, color: '#7FB9B6' }}>Higor Matheus Paes</div>
        <div style={{ fontSize: 80, marginTop: 16 }}>Desenvolvedor Full Stack</div>
        <div style={{ fontSize: 34, marginTop: 28, color: '#A6A29C' }}>Laravel · Python · Java · Next.js</div>
        <div style={{ fontSize: 28, marginTop: 72, color: '#A6A29C' }}>hpaesdev.com</div>
      </div>
    ),
    size,
  )
}
