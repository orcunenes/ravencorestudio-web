import { useEffect, useCallback } from 'react'
import './Lightbox.css'

function largeSrc(src) {
  return src.replace(/\.jpg$/, '-lg.jpg')
}

function Lightbox({ images, index, alt, onClose, onNavigate }) {
  const hasMany = images.length > 1

  const prev = useCallback(() => {
    onNavigate((index - 1 + images.length) % images.length)
  }, [index, images.length, onNavigate])

  const next = useCallback(() => {
    onNavigate((index + 1) % images.length)
  }, [index, images.length, onNavigate])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft' && hasMany) prev()
      else if (e.key === 'ArrowRight' && hasMany) next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next, hasMany])

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <button
        className="lightbox__close"
        aria-label="Close"
        onClick={onClose}
      >
        ✕
      </button>

      {hasMany && (
        <button
          className="lightbox__nav lightbox__nav--prev"
          aria-label="Previous"
          onClick={(e) => { e.stopPropagation(); prev() }}
        >
          ‹
        </button>
      )}

      <img
        key={images[index]}
        className="lightbox__image"
        src={largeSrc(images[index])}
        alt={`${alt} ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
      />

      {hasMany && (
        <button
          className="lightbox__nav lightbox__nav--next"
          aria-label="Next"
          onClick={(e) => { e.stopPropagation(); next() }}
        >
          ›
        </button>
      )}

      {hasMany && (
        <div className="lightbox__counter">
          {index + 1} / {images.length}
        </div>
      )}
    </div>
  )
}

export default Lightbox
