import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react'
import { engagementPhotos, preWeddingPhotos, weddingData } from './weddingData'

export function ScratchReveal({ onContinue }: { onContinue: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const drawing = useRef(false)
  const [revealed, setRevealed] = useState(false)
  const reduceMotion = useReducedMotion()

  const reveal = () => {
    if (!revealed) setRevealed(true)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const card = cardRef.current
    if (!canvas || !card) return

    const paintCanvas = () => {
      const size = card.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(size.width * dpr)
      canvas.height = Math.round(size.height * dpr)
      canvas.style.width = `${size.width}px`
      canvas.style.height = `${size.height}px`

      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const gold = ctx.createLinearGradient(0, 0, size.width, size.height)
      gold.addColorStop(0, '#9e7428')
      gold.addColorStop(.24, '#eed999')
      gold.addColorStop(.52, '#c09a43')
      gold.addColorStop(.76, '#f4df9d')
      gold.addColorStop(1, '#8d6422')
      ctx.fillStyle = gold
      ctx.beginPath()
      ctx.arc(size.width / 2, size.height / 2, size.width / 2, 0, Math.PI * 2)
      ctx.fill()

      ctx.globalAlpha = .22
      ctx.fillStyle = '#fff5c7'
      for (let i = 0; i < 220; i++) {
        ctx.beginPath()
        ctx.arc((i * 67) % size.width, (i * 97) % size.height, (i % 3) + 1.2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    paintCanvas()
    window.addEventListener('resize', paintCanvas)
    return () => window.removeEventListener('resize', paintCanvas)
  }, [revealed])

  const scratch = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY, 27 * scaleX, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    if (Math.random() < .55) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      let cleared = 0
      let sampled = 0
      for (let i = 3; i < pixels.length; i += 256) {
        sampled++
        if (pixels[i] === 0) cleared++
      }
      if (sampled > 0 && cleared / sampled > .55) {
        canvas.style.opacity = '0'
        reveal()
      }
    }
  }

  const addToCalendar = () => {
    const stamp = weddingData.date.iso.replace(/[-:]/g, '').split('.')[0]
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',`DTSTART:${stamp}Z`,`SUMMARY:Rupak Gola and Anshika Prajapati Wedding`,`DESCRIPTION:Wedding celebration of Rupak Gola and Anshika Prajapati`,`END:VEVENT`,`END:VCALENDAR`].join('\r\n')
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'rupak-anshika-wedding.ics'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="scratch-section" id="date">
      <div className="scratch-mandala" />
      <div className="scratch-particles">{Array.from({length:18},(_,i)=><i key={i}/>)}</div>
      <motion.div className="scratch-heading" initial={reduceMotion ? false : {opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <p>Our Most Cherished Moment</p>
        <h2>Something Special Is<br/><em>Waiting For You!</em></h2>
        <span>Scratch the circle to reveal our special day.</span>
      </motion.div>

      <motion.div ref={cardRef} className={`scratch-card ${revealed?'revealed':''}`}
        initial={reduceMotion ? false : {opacity:0,scale:.88,rotate:-3}}
        animate={{opacity:1,scale:1,rotate:0}}
        transition={{duration:.9,ease:'easeOut'}}
        whileInView={{opacity:1,scale:1}}
        viewport={{once:true}}>
        <div className="circular-ornament ornament-one" />
        <div className="circular-ornament ornament-two" />
        <div className="scratch-reveal">
          <p>Save The Date</p>
          <h3>Rupak <b>♥</b> Anshika</h3>
          <strong>{weddingData.date.display}</strong>
          <span>Two Hearts. One Beautiful Journey.</span>
          <div className="scratch-actions">
            <button onClick={addToCalendar}><CalendarDays/> Add to Calendar</button>
            <button onClick={onContinue}>Continue Exploring <ChevronRight/></button>
          </div>
        </div>
        {!revealed && (
          <canvas ref={canvasRef} className="scratch-canvas" aria-label="Scratch circle to reveal the wedding date"
            onPointerDown={(e)=>{e.preventDefault();drawing.current=true;e.currentTarget.setPointerCapture(e.pointerId);scratch(e)}}
            onPointerUp={(e)=>{drawing.current=false;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)}}
            onPointerCancel={()=>{drawing.current=false}}
            onPointerMove={scratch} />
        )}
        {revealed && <div className="confetti" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i}/>)}</div>}
      </motion.div>

      {!revealed && <motion.button whileHover={reduceMotion ? undefined : {scale:1.05}} whileTap={{scale:.96}} className="reveal-alternative" onClick={reveal}>Reveal Date</motion.button>}
      {!revealed && <p className="swipe-note">Swipe or drag to reveal</p>}
    </section>
  )
}

function OrbitGallery({ kind, heading, subtitle, photos }: {
  kind: 'pre' | 'engagement'
  heading: string
  subtitle: string
  photos: Array<{src:string;category:string;caption:string}>
}) {
  const [active, setActive] = useState(0)
  const [rotation, setRotation] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lightbox, setLightbox] = useState<number|null>(null)
  const rotationRef = useRef(0)
  const dragRef = useRef({active:false,startX:0,base:0,moved:false})
  const reduceMotion = useReducedMotion()
  const count = photos.length

  useEffect(() => {
    if (paused || lightbox !== null || reduceMotion) return
    let frame = 0
    let previous = performance.now()
    const animate = (now:number) => {
      const delta = Math.min(now - previous, 32)
      previous = now
      setRotation(value => {
        const next = value - delta * .004
        rotationRef.current = next
        return next
      })
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [paused, lightbox, reduceMotion])

  const selectPhoto = (index:number) => {
    const next = (index + count) % count
    setActive(next)
    const target = -next * (360 / count)
    setRotation(target)
    rotationRef.current = target
  }

  const navigate = (direction:number) => selectPhoto(active + direction)

  const beginDrag = (x:number) => {
    dragRef.current = {active:true,startX:x,base:rotationRef.current,moved:false}
  }
  const moveDrag = (x:number) => {
    if (!dragRef.current.active) return
    const delta = x - dragRef.current.startX
    if (Math.abs(delta) > 5) dragRef.current.moved = true
    const next = dragRef.current.base + delta * .32
    rotationRef.current = next
    setRotation(next)
  }
  const endDrag = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    if (dragRef.current.moved) {
      const step = 360 / count
      const nearest = ((Math.round(-rotationRef.current / step) % count) + count) % count
      selectPhoto(nearest)
    }
  }

  return (
    <section className={`orbit-gallery ${kind}-gallery section`} id={kind==='pre'?'pre-wedding':'engagement'}>
      <motion.div className="gallery-heading" initial={reduceMotion ? false : {opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <p>{kind==='pre'?'Pre-Wedding Moments':'Engagement Celebration'}</p>
        <h2>{heading}</h2>
        <span>{subtitle}</span>
      </motion.div>

      <motion.div className="orbit-stage" initial={reduceMotion ? false : {opacity:0,scale:.94}} whileInView={{opacity:1,scale:1}} viewport={{once:true}}
        onPointerDown={(e)=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);beginDrag(e.clientX)}}
        onPointerMove={(e)=>moveDrag(e.clientX)}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}>
        <div className="orbit-center"><span>Our Beautiful</span><em>{kind==='pre'?'Journey':'Promise'}</em></div>
        <div className="orbit-ring">
          {photos.map((photo,index)=>{
            const angle = (index * 360 / count + rotation) * Math.PI / 180
            const depth = (Math.cos(angle)+1)/2
            const normalized = Math.sin(angle)
            const scale = .68 + depth * .32
            const mobile = typeof window !== 'undefined' && window.innerWidth < 700
            const x = normalized * (mobile ? 27 : 32)
            const z = (Math.cos(angle)-1)*240
            return (
              <motion.button key={photo.src} className={`orbit-card ${index===active?'active':''}`}
                animate={{transform:`translate3d(${x}vw, ${-Math.abs(normalized)*18}px, ${z}px) scale(${scale}) rotateY(${-normalized*18}deg)`,opacity:.48+depth*.52}}
                transition={{type:'spring',stiffness:110,damping:22}}
                style={{zIndex:Math.round(depth*100)}}
                onClick={(e)=>{e.stopPropagation();if(index===active)setLightbox(index);else selectPhoto(index)}}
                aria-label={`${index===active?'Open':'Bring to front'} ${photo.caption}`}>
                <img src={photo.src} alt={photo.caption} loading={index<3?'eager':'lazy'} />
                <div><small>{photo.category}</small><strong>{photo.caption}</strong></div>
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <div className="orbit-controls">
        <motion.button whileTap={{scale:.9}} onClick={()=>navigate(-1)} aria-label="Previous photograph"><ChevronLeft/></motion.button>
        <motion.button whileTap={{scale:.9}} className="orbit-play" onClick={()=>setPaused(!paused)} aria-label={paused?'Resume rotation':'Pause rotation'}>{paused?<Play/>:<Pause/>}</motion.button>
        <motion.button whileTap={{scale:.9}} onClick={()=>navigate(1)} aria-label="Next photograph"><ChevronRight/></motion.button>
      </div>

      <AnimatePresence>{lightbox!==null&&(
        <motion.div className="gallery-lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)}>
          <button className="lightbox-close" aria-label="Close gallery" onClick={()=>setLightbox(null)}><X/></button>
          <button className="lightbox-prev" aria-label="Previous photograph" onClick={(e)=>{e.stopPropagation();navigate(-1)}}><ChevronLeft/></button>
          <motion.img key={photos[lightbox].src} src={photos[lightbox].src} alt={photos[lightbox].caption} initial={reduceMotion ? false : {opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.35}} onClick={(e)=>e.stopPropagation()} />
          <div className="lightbox-caption" onClick={(e)=>e.stopPropagation()}><small>{photos[lightbox].category}</small><strong>{photos[lightbox].caption}</strong></div>
          <button className="lightbox-next" aria-label="Next photograph" onClick={(e)=>{e.stopPropagation();navigate(1)}}><ChevronRight/></button>
        </motion.div>
      )}</AnimatePresence>
    </section>
  )
}

export function JourneyGallery() {
  return (
    <>
      <OrbitGallery kind="pre" heading="Our Pre-Wedding Story" subtitle="Every picture captures a beautiful chapter of our journey." photos={preWeddingPhotos} />
      <OrbitGallery kind="engagement" heading="From Yes to Forever" subtitle="A beautiful promise, a special moment, and memories for a lifetime." photos={engagementPhotos} />
    </>
  )
}
