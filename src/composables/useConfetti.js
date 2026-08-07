import gsap from 'gsap'

const DEFAULT_COLORS = ['#7fbf8c', '#bce3c2', '#3e7a4f', '#8aa65e', '#ffffff']

export function useConfetti() {
  function burst(container, { count = 26, colors = DEFAULT_COLORS, originX = '50%', originY = '20%' } = {}) {
    if (!container) return

    const frag = document.createDocumentFragment()
    const pieces = []

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span')
      const isRound = Math.random() > 0.5
      const size = 5 + Math.random() * 6
      el.style.position = 'absolute'
      el.style.left = originX
      el.style.top = originY
      el.style.width = `${size}px`
      el.style.height = `${size}px`
      el.style.background = colors[i % colors.length]
      el.style.borderRadius = isRound ? '50%' : '2px'
      el.style.pointerEvents = 'none'
      el.style.willChange = 'transform, opacity'
      frag.appendChild(el)
      pieces.push(el)
    }
    container.appendChild(frag)

    pieces.forEach((el) => {
      const angle = Math.random() * Math.PI * 2
      const distance = 60 + Math.random() * 140
      const x = Math.cos(angle) * distance
      const y = Math.sin(angle) * distance * 0.7 - 40
      const rotate = (Math.random() - 0.5) * 480

      gsap
        .timeline({ onComplete: () => el.remove() })
        .fromTo(
          el,
          { x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 },
          {
            x,
            y: y - 60,
            scale: 1,
            rotate: rotate * 0.4,
            duration: 0.5 + Math.random() * 0.3,
            ease: 'power2.out',
          }
        )
        .to(el, {
          y: y + 90,
          rotate,
          opacity: 0,
          duration: 0.6 + Math.random() * 0.4,
          ease: 'power1.in',
        })
    })
  }

  return { burst }
}
