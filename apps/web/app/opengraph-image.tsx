import { ImageResponse } from 'next/og'

export const alt = 'Higor Matheus Paes, Desenvolvedor Full Stack'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 96px', background: '#0D0E11', color: '#E2E4E9', borderLeft: '16px solid #BB72E9' }}>
        <div style={{ fontSize: 36, color: '#BB72E9' }}>Higor Matheus Paes</div>
        <div style={{ fontSize: 80, marginTop: 16 }}>Desenvolvedor Full Stack</div>
        <div style={{ fontSize: 34, marginTop: 28, color: '#878EA1' }}>Laravel · Python · Java · Next.js</div>
        <div style={{ fontSize: 28, marginTop: 72, color: '#878EA1' }}>hpaesdev.com</div>
      </div>
    ),
    size,
  )
}
