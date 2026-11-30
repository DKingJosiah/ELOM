import { useRef, useState, type ImgHTMLAttributes } from 'react'

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height'> & {
  width: number
  height: number
  src: string
  alt: string
  priority?: boolean
  imgClassName?: string
}

export function Img({
  width,
  height,
  src,
  alt,
  priority = false,
  className = '',
  imgClassName = '',
  ...rest
}: ImgProps) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)
  const settled = useRef(false)

  const markLoaded = () => {
    if (settled.current) return
    settled.current = true
    setLoaded(true)
  }

  const markErrored = () => {
    if (settled.current) return
    settled.current = true
    setErrored(true)
  }

  const attach = (node: HTMLImageElement | null) => {
    if (!node || settled.current) return
    if (node.complete) {
      if (node.naturalWidth > 0) markLoaded()
      else markErrored()
    }
  }

  if (errored) {
    return (
      <div
        className={`bg-surface-tertiary flex items-center justify-center ${className}`}
        style={{ aspectRatio: `${width}/${height}` }}
        role="img"
        aria-label={alt}
      >
        <span className="text-xs text-text-secondary/70">Image unavailable</span>
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${width}/${height}` }}
    >
      {!loaded && <div className="absolute inset-0 skeleton" aria-hidden="true" />}
      <img
        ref={attach}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={markLoaded}
        onError={markErrored}
        className={`block w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
        {...rest}
      />
    </div>
  )
}
