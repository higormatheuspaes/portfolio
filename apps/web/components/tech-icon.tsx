import * as si from 'simple-icons'

type Props = {
  name: string
  size?: number
}

export default function TechIcon({ name, size = 16 }: Props) {
  const key = `si${name.replace(/\s/g, '').replace(/\./g, 'dot').replace(/\+/g, 'plus')}` as keyof typeof si
  const icon = si[key] as { svg: string; hex: string } | undefined

  if (!icon) return null

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={`#${icon.hex}`}
      dangerouslySetInnerHTML={{ __html: icon.svg.replace(/<svg[^>]*>/, '').replace('</svg>', '') }}
    />
  )
}