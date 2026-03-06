import { useState, useEffect, useRef } from 'react'
import styles from './Carousel.module.css'

const textPositionMap = {
  'top-left': styles.textTopLeft,
  'top-center': styles.textTopCenter,
  'top-right': styles.textTopRight,
  'center': styles.textCenter,
  'bottom-center': styles.textBottomCenter,
  'bottom-right': styles.textBottomRight,
  'bottom-left': styles.textBottomLeft,
}

function Carousel({
  slides = [],
  autoPlay = false,
  interval = 4000,
  loop = true,
  showArrows = true,
  showDots = true,
  arrowColor = '#fff',
  dotColor = '#fff',
  titleStyle = {},
  descriptionStyle = {},
  height = '400px',
  className = '',
  style = {},
}) {
  const [current, setCurrent] = useState(0)
  const total = slides.length
  const timerRef = useRef(null)

  useEffect(() => {
    if (!autoPlay || total <= 0) return
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev < total - 1 ? prev + 1 : loop ? 0 : prev))
    }, interval)
    return () => clearInterval(timerRef.current)
  }, [autoPlay, total, interval, loop])

  function handlePrev() {
    setCurrent((prev) => {
      if (prev > 0) return prev - 1
      return loop ? total - 1 : 0
    })
  }

  function handleNext() {
    setCurrent((prev) => {
      if (prev < total - 1) return prev + 1
      return loop ? 0 : prev
    })
  }

  const showControls = total > 1
  const containerClass = [styles.carousel, className].filter(Boolean).join(' ')

  return (
    <div className={containerClass} style={{ height, ...style }}>
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className={styles.slide}>
              {slide.image && (
                <img
                  src={slide.image}
                  alt={slide.imageAlt || ''}
                  className={styles.slideImage}
                />
              )}
              {slide.content ? (
                <div className={styles.slideContent}>{slide.content}</div>
              ) : (slide.title || slide.description) ? (
                <div
                  className={[
                    styles.overlay,
                    textPositionMap[slide.textPosition] || styles.textBottomLeft,
                  ].join(' ')}
                >
                  {slide.title && <h2 className={styles.slideTitle} style={titleStyle}>{slide.title}</h2>}
                  {slide.description && (
                    <p className={styles.slideDescription} style={descriptionStyle}>{slide.description}</p>
                  )}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {showControls && showArrows && (
        <>
          <button
            className={[styles.arrow, styles.arrowPrev].join(' ')}
            style={{ color: arrowColor }}
            onClick={handlePrev}
            aria-label="Slide anterior"
          >
            ‹
          </button>
          <button
            className={[styles.arrow, styles.arrowNext].join(' ')}
            style={{ color: arrowColor }}
            onClick={handleNext}
            aria-label="Próximo slide"
          >
            ›
          </button>
        </>
      )}

      {showControls && showDots && (
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <button
              key={i}
              className={[styles.dot, i === current ? styles.dotActive : ''].filter(Boolean).join(' ')}
              style={{ backgroundColor: dotColor }}
              onClick={() => setCurrent(i)}
              aria-label={`Ir para slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Carousel
