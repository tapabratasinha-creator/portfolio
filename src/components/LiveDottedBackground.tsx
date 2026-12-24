import { useEffect, useRef } from 'react'

export default function LiveDottedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let width = 0
    let height = 0

    // Mouse coordinates with easing
    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * window.devicePixelRatio
      canvas.height = height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resize()
    window.addEventListener('resize', resize)

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX
      mouse.targetY = e.clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.targetX = e.touches[0].clientX
        mouse.targetY = e.touches[0].clientY
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    // Autonomous pulse wave
    let waveTime = 0

    // Drifting signal nodes
    const NODE_COUNT = 18
    const nodes: { x: number; y: number; vx: number; vy: number; radius: number; pulse: number }[] = []
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.5 + 1,
        pulse: Math.random() * Math.PI * 2,
      })
    }

    const SPACING = 34

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.1
      mouse.y += (mouse.targetY - mouse.y) * 0.1

      waveTime += 0.015

      const isDark = document.documentElement.getAttribute('data-theme') !== 'light'
      const baseDotColor = isDark ? 'rgba(226, 232, 240, 0.11)' : 'rgba(15, 23, 42, 0.06)'
      const tealColor = isDark ? 'rgba(67, 217, 208, ' : 'rgba(12, 165, 160, '
      const blueColor = isDark ? 'rgba(108, 140, 255, ' : 'rgba(61, 95, 217, '

      // 1. Draw live dot matrix
      for (let x = SPACING; x < width; x += SPACING) {
        for (let y = SPACING; y < height; y += SPACING) {
          // Distance from mouse
          const dx = mouse.x - x
          const dy = mouse.y - y
          const distMouse = Math.sqrt(dx * dx + dy * dy)

          // Distance-based wave effect
          const wave = Math.sin(x * 0.005 + y * 0.005 - waveTime) * 0.5 + 0.5

          let dotAlpha = 0.08
          let dotRadius = 1
          let fillStyle = baseDotColor

          if (distMouse < 180) {
            // Interactive mouse glow
            const proximity = 1 - distMouse / 180
            dotAlpha = 0.15 + proximity * 0.65
            dotRadius = 1 + proximity * 1.6
            fillStyle = `${tealColor}${dotAlpha})`
          } else if (wave > 0.88) {
            // Wave highlight
            const waveGlow = (wave - 0.88) / 0.12
            dotAlpha = 0.1 + waveGlow * 0.2
            dotRadius = 1 + waveGlow * 0.5
            fillStyle = `${blueColor}${dotAlpha})`
          }

          ctx.beginPath()
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2)
          ctx.fillStyle = fillStyle
          ctx.fill()
        }
      }

      // 2. Update and draw drifting connection nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        n.x += n.vx
        n.y += n.vy
        n.pulse += 0.03

        if (n.x < 0) n.x = width
        if (n.x > width) n.x = 0
        if (n.y < 0) n.y = height
        if (n.y > height) n.y = 0

        const pulseAlpha = (Math.sin(n.pulse) * 0.5 + 0.5) * 0.35 + 0.15
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
        ctx.fillStyle = `${tealColor}${pulseAlpha})`
        ctx.fill()

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j]
          const dist = Math.hypot(n.x - n2.x, n.y - n2.y)
          if (dist < 140) {
            const lineAlpha = (1 - dist / 140) * 0.14
            ctx.beginPath()
            ctx.strokeStyle = `${tealColor}${lineAlpha})`
            ctx.lineWidth = 0.8
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(n2.x, n2.y)
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* Organic contour lines & blush accent shapes (matches reference artwork without any text) */}
      <svg
        viewBox="0 0 1192 670"
        preserveAspectRatio="xMidYMid slice"
        className="contour-bg-svg"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      >
        <defs>
          <filter id="bg-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.035" />
            </feComponentTransfer>
          </filter>
        </defs>

        {/* Base subtle texture */}
        <rect width="1192" height="670" fill="var(--color-bg)" />

        {/* Flowing organic contour lines */}
        <g
          fill="none"
          stroke="var(--color-contour-line)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Left-top sweeping curve down through center */}
          <path d="M -10 55 C 55 155, 195 165, 340 205 C 465 240, 525 320, 565 405 C 600 480, 575 595, 705 680" />
          {/* Top-center vertical organic wave */}
          <path d="M 555 -10 C 540 55, 625 90, 660 155 C 705 235, 670 370, 715 475 C 755 570, 835 615, 925 680" />
          {/* Top-right sweeping curve */}
          <path d="M 1005 -10 C 1030 110, 1080 220, 1205 255" />
          {/* Far-right small inner loop */}
          <path d="M 1205 150 C 1140 135, 1130 180, 1205 205" />
          {/* Upper-left oval pill loop */}
          <path d="M 270 118 C 305 104, 410 120, 428 150 C 438 168, 410 176, 365 165 C 315 152, 248 130, 270 118 Z" />
          {/* Mid-left curve sweeping down to bottom */}
          <path d="M -10 245 C 65 290, 50 385, 120 445 C 185 500, 315 495, 355 555 C 385 600, 365 645, 355 680" />
          {/* Bottom-left curved ribbon */}
          <path d="M -10 495 C 45 545, 120 570, 130 620 C 138 655, 110 672, 102 685" />
          {/* Bottom-left small vertical arch */}
          <path d="M 290 680 C 292 645, 294 615, 310 615 C 326 615, 326 648, 322 680" />
        </g>

        {/* Soft muted blush/coral organic bean shapes */}
        <g fill="var(--color-contour-blob)">
          {/* Left bean accent */}
          <path d="M 35 198 C 52 188, 78 205, 98 242 C 118 278, 125 322, 104 336 C 82 350, 58 318, 42 282 C 25 245, 18 208, 35 198 Z" />
          {/* Lower-right bean accent */}
          <path d="M 792 504 C 810 496, 840 520, 862 550 C 884 578, 882 602, 858 598 C 832 594, 804 568, 788 538 C 776 516, 778 510, 792 504 Z" />
        </g>

        {/* Subtle grain overlay */}
        <rect width="1192" height="670" filter="url(#bg-grain)" />
      </svg>

      {/* Existing live interactive dotted pattern layered on top */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  )
}
