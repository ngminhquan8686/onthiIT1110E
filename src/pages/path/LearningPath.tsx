import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { allProblems } from '../../problems'
import { CHAPTERS } from '../../problems/chapters'
import { useProgress } from '../../store/progress'
import { buttonClass } from '../../components/ui/Button'
import { ChapterGlyph, PixelArt, SNAKE_FRAMES, SNAKE_PALETTE, CHECK_SPRITE } from '../../components/PixelArt'
import {
  arcAtY,
  buildStops,
  campArcs,
  currentStopIndex,
  layoutScene,
  nearestCamp,
  pointAtArc,
  sampleTrail,
  type ChapterStop,
  type Sample,
  type SceneLayout,
  type Stop,
} from './pathModel'
import { paintScene, readPalette, type Overlay, type R } from './sceneArt'
import { FIRE_A, FIRE_B, FIRE_PALETTE, FLAG_A, FLAG_B, SpriteG, SUMMIT_STAR, TENT, TENT_PALETTE } from './sprites'
import { CHAPTER_VI } from './chapterNames'
import './path.css'

const EXAM_QUESTIONS = 5
const pad2 = (n: number) => String(n).padStart(2, '0')

function stopName(s: Stop): string {
  if (s.kind === 'base') return 'Trại gốc'
  if (s.kind === 'summit') return 'Đỉnh · Thi thử 90 phút'
  return `${s.chapter.short} · ${s.chapter.title}`
}

function stopTag(s: Stop): string {
  if (s.kind === 'base') return 'XUẤT PHÁT'
  if (s.kind === 'summit') return 'ĐỈNH NÚI'
  return `CHẶNG ${pad2(s.stage)} · ${s.chapter.short.toUpperCase()}`
}

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true

function sceneOptions(w: number, vh: number) {
  const narrow = w < 760
  return {
    px: narrow ? 6 : 8,
    gap: narrow ? 520 : 470,
    padTop: Math.max(300, Math.round(vh * 0.55)),
    padBottom: Math.max(300, Math.round(vh * 0.5)),
  }
}

export default function LearningPath() {
  const { solved } = useProgress()
  const stops = useMemo(() => buildStops(CHAPTERS, allProblems, solved), [solved])
  const current = currentStopIndex(stops)
  const total = allProblems.length
  const solvedCount = stops.reduce((n, s) => n + (s.kind === 'chapter' ? s.solvedIds.length : 0), 0)

  const hostRef = useRef<HTMLDivElement>(null)
  const snakeRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; vh: number } | null>(null)
  const [focused, setFocused] = useState(current)
  const focusedRef = useRef(current)
  const [panelOpen, setPanelOpen] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1180)

  useEffect(() => {
    const prev = document.title
    document.title = 'Lộ trình · Ôn thi IT1110E'
    return () => {
      document.title = prev
    }
  }, [])

  // Measure: width from the host, height budget from the viewport.
  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const measure = () => {
      const w = Math.round(host.clientWidth)
      const vh = window.innerHeight
      setSize((s) => (s && s.w === w && Math.abs(s.vh - vh) < 120 ? s : { w, vh }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(host)
    return () => ro.disconnect()
  }, [])

  const layout: SceneLayout | null = useMemo(
    () => (size ? layoutScene(size.w, stops.length, sceneOptions(size.w, size.vh)) : null),
    [size, stops.length],
  )
  const samples = useMemo(() => (layout ? sampleTrail(layout.camps) : []), [layout])
  const arcs = useMemo(() => (layout ? campArcs(samples, layout.camps) : []), [layout, samples])
  const doneArc = arcs[current] ?? 0

  const hostTop = () => (hostRef.current ? hostRef.current.getBoundingClientRect().top + window.scrollY : 0)
  /** The reading line: a bit below centre, above the bottom bar. */
  const readingLine = () => window.innerHeight * (window.innerWidth < 760 ? 0.3 : 0.52)

  const scrollToCamp = useCallback(
    (i: number, smooth = true) => {
      if (!layout) return
      const top = hostTop() + layout.camps[i].y - readingLine()
      window.scrollTo({ top: Math.max(0, top), behavior: smooth && !prefersReduced() ? 'smooth' : 'auto' })
    },
    [layout],
  )

  // Snake: scroll-linked position along the trail, eased toward the target each frame.
  const shownRef = useRef<number | null>(null)
  const firstScroll = useRef(true)
  useEffect(() => {
    if (!layout || samples.length === 0) return
    const reduce = prefersReduced()
    let raf = 0
    const snake = snakeRef.current
    const place = (s: number, moving: boolean) => {
      const p = pointAtArc(samples, s)
      if (snake) {
        snake.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y)}px)`
        snake.dataset.dir = p.dir === -1 ? 'left' : 'right'
        snake.classList.toggle('is-moving', moving)
      }
      const idx = nearestCamp(arcs, s)
      if (idx !== focusedRef.current) {
        focusedRef.current = idx
        setFocused(idx)
      }
    }
    const target = () => arcAtY(samples, window.scrollY + readingLine() - hostTop())
    let last = 0
    const tick = (now: number) => {
      const t = target()
      let s = shownRef.current ?? t
      // frame-rate independent easing: ~63% of the way every 110ms
      const dt = last ? Math.min(100, now - last) : 16
      last = now
      s = reduce ? t : s + (t - s) * (1 - Math.exp(-dt / 110))
      if (Math.abs(t - s) < 0.75) s = t
      shownRef.current = s
      place(s, s !== t)
      if (s !== t) raf = requestAnimationFrame(tick)
      else {
        raf = 0
        last = 0
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    if (firstScroll.current) {
      firstScroll.current = false
      // Runs in a later commit than the shell's scroll reset (the scene needs a measured width).
      scrollToCamp(focusedRef.current, false)
      shownRef.current = arcs[focusedRef.current]
      place(shownRef.current, false)
      onScroll()
    } else {
      onScroll()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [layout, samples, arcs, scrollToCamp])

  const go = (i: number) => {
    const j = Math.max(0, Math.min(stops.length - 1, i))
    focusedRef.current = j
    setFocused(j)
    scrollToCamp(j)
  }

  const focusedStop = stops[focused] ?? stops[0]

  return (
    <div className="path-page">
      <PathPanel
        open={panelOpen}
        onToggle={() => setPanelOpen((o) => !o)}
        stops={stops}
        current={current}
        focused={focused}
        solvedCount={solvedCount}
        total={total}
        onPick={(i) => {
          go(i)
          if (window.innerWidth < 760) setPanelOpen(false)
        }}
      />

      <section className="path-scene" aria-label="Lộ trình leo núi: từ trại gốc tới đỉnh là đề thi thử"
        ref={hostRef}
        style={layout ? { height: layout.height } : undefined}
      >
        {layout && (
          <>
            <SceneArt layout={layout} samples={samples} doneArc={doneArc} stops={stops} current={current} />
            <ol className="path-camps" style={{ height: layout.height }}>
              {stops.map((s, i) => (
                <Camp
                  key={i}
                  stop={s}
                  index={i}
                  layout={layout}
                  isCurrent={i === current}
                  isFocused={i === focused}
                  done={s.kind === 'chapter' ? s.complete : s.kind === 'base'}
                  next={stops[i + 1]}
                  onSelect={() => go(i)}
                />
              ))}
            </ol>
            <div className="path-snake" ref={snakeRef} aria-hidden="true">
              <div className="path-snake__body">
                <PixelArt sprite={SNAKE_FRAMES[0]} palette={SNAKE_PALETTE} px={layout.px * 0.75} className="path-snake__f0" />
                <PixelArt sprite={SNAKE_FRAMES[1]} palette={SNAKE_PALETTE} px={layout.px * 0.75} className="path-snake__f1" />
              </div>
            </div>
          </>
        )}
      </section>

      <BottomBar stop={focusedStop} index={focused} count={stops.length} onPrev={() => go(focused - 1)} onNext={() => go(focused + 1)} solved={solved} />
    </div>
  )
}

/* ============================ scene ============================ */

function rects(list: R[]) {
  return list.map((r, i) => (
    <rect
      key={i}
      x={r.x}
      y={r.y}
      width={r.w}
      height={r.h}
      fill={r.f}
      className={r.c}
      opacity={r.o}
      style={r.d !== undefined ? ({ animationDelay: `${r.d}ms` } as CSSProperties) : undefined}
    />
  ))
}

function SceneArt({
  layout,
  samples,
  doneArc,
  stops,
  current,
}: {
  layout: SceneLayout
  samples: Sample[]
  doneArc: number
  stops: Stop[]
  current: number
}) {
  const skyRef = useRef<HTMLCanvasElement>(null)
  const landRef = useRef<HTMLCanvasElement>(null)
  const [overlay, setOverlay] = useState<Overlay | null>(null)
  const { width: W, height: H, px } = layout
  const cols = Math.ceil(W / px)
  const rows = Math.ceil(H / px)
  useEffect(() => {
    const sky = skyRef.current?.getContext('2d')
    const land = landRef.current?.getContext('2d')
    if (!sky || !land) return
    sky.clearRect(0, 0, cols, rows)
    land.clearRect(0, 0, cols, rows)
    setOverlay(paintScene(sky, land, layout, samples, doneArc, readPalette()))
  }, [layout, samples, doneArc, cols, rows])
  return (
    <>
      <canvas ref={skyRef} className="path-canvas" width={cols} height={rows} style={{ width: cols * px, height: rows * px }} aria-hidden="true" />
      <svg className="path-svg pixel" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
        {overlay && <g>{rects(overlay.twinkles)}</g>}
        {overlay && <g>{rects(overlay.clouds)}</g>}
      </svg>
      <canvas ref={landRef} className="path-canvas" width={cols} height={rows} style={{ width: cols * px, height: rows * px }} aria-hidden="true" />
      <svg className="path-svg pixel" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
      {layout.camps.map((c, i) => {
        const s = stops[i]
        const side = c.x < layout.cx ? -1 : 1
        const tentX = c.x + side * px * 9
        const flagX = c.x - side * px * 4
        const reached = i <= current
        const flagColor = i < current ? 'var(--scene-trail-done)' : i === current ? '#ff7a59' : '#8b86b5'
        if (s.kind === 'summit') {
          return (
            <g key={i}>
              <SpriteG sprite={FLAG_A} palette={{ '|': '#d8d2f0', f: flagColor }} x={c.x + px * 2} y={c.y - px * 2} px={px * 1.5} className="scene-flag scene-flag--a" />
              <SpriteG sprite={FLAG_B} palette={{ '|': '#d8d2f0', f: flagColor }} x={c.x + px * 2} y={c.y - px * 2} px={px * 1.5} className="scene-flag scene-flag--b" />
              <SpriteG sprite={SUMMIT_STAR} palette={{ y: 'var(--scene-trail-done)' }} x={c.x} y={c.y - px * 20} px={px} className="scene-summit-star" />
            </g>
          )
        }
        return (
          <g key={i}>
            <SpriteG sprite={TENT} palette={TENT_PALETTE} x={tentX} y={c.y + px * 2} px={px} />
            {s.kind === 'base' ? (
              <>
                <SpriteG sprite={FIRE_A} palette={FIRE_PALETTE} x={c.x - side * px * 5} y={c.y + px * 2} px={px} className="scene-fire scene-fire--a" />
                <SpriteG sprite={FIRE_B} palette={FIRE_PALETTE} x={c.x - side * px * 5} y={c.y + px * 2} px={px} className="scene-fire scene-fire--b" />
              </>
            ) : (
              <>
                <SpriteG sprite={FLAG_A} palette={{ '|': '#d8d2f0', f: flagColor }} x={flagX} y={c.y + px} px={px} className={reached ? 'scene-flag scene-flag--a' : undefined} />
                {reached && <SpriteG sprite={FLAG_B} palette={{ '|': '#d8d2f0', f: flagColor }} x={flagX} y={c.y + px} px={px} className="scene-flag scene-flag--b" />}
              </>
            )}
          </g>
        )
      })}
      </svg>
    </>
  )
}

/* ============================ camps + card ============================ */

function Camp({
  stop,
  index,
  layout,
  isCurrent,
  isFocused,
  done,
  next,
  onSelect,
}: {
  stop: Stop
  index: number
  layout: SceneLayout
  isCurrent: boolean
  isFocused: boolean
  done: boolean
  next: Stop | undefined
  onSelect: () => void
}) {
  const c = layout.camps[index]
  const narrow = layout.width < 760
  const side: 'left' | 'right' = narrow ? 'right' : c.x <= layout.cx ? 'right' : 'left'
  const progress = stop.kind === 'chapter' ? `, đã giải ${stop.solvedIds.length}/${stop.problems.length} bài` : ''
  return (
    <li
      className={`camp camp--${stop.kind}${isFocused ? ' is-focused' : ''}${isCurrent ? ' is-current' : ''}${done ? ' is-done' : ''}`}
      style={{ left: c.x, top: c.y }}
    >
      <button
        type="button"
        className="camp__marker"
        onClick={onSelect}
        aria-label={`${stopName(stop)}${progress}${isCurrent ? ' (bạn đang ở đây)' : ''}`}
        aria-current={isCurrent ? 'step' : undefined}
        onFocus={(e) => {
          // keyboard users: bring the camp (and its card) to the reading line
          if (!isFocused && e.currentTarget.matches(':focus-visible')) onSelect()
        }}
      >
        <span className="camp__ring" aria-hidden="true" />
      </button>
      {!isFocused && (
        <span className={`camp__label camp__label--${side}`} aria-hidden="true">
          {stop.kind === 'chapter' && done && <PixelArt sprite={CHECK_SPRITE} palette={{ '#': 'var(--scene-trail-done)' }} px={1.5} />}
          {stop.kind === 'chapter' ? stop.chapter.short : stop.kind === 'base' ? 'Trại gốc' : 'Đỉnh'}
        </span>
      )}
      {isFocused && (
        <StopCard
          key={index}
          stop={stop}
          next={next}
          side={narrow ? 'below' : side}
          isCurrent={isCurrent}
          style={narrow ? { left: 12 - c.x, width: layout.width - 24 } : undefined}
        />
      )}
    </li>
  )
}

function StopCard({
  stop,
  next,
  side,
  isCurrent,
  style,
}: {
  stop: Stop
  next: Stop | undefined
  side: 'left' | 'right' | 'below'
  isCurrent: boolean
  style?: CSSProperties
}) {
  return (
    <div className={`stop-card stop-card--${side}${stop.kind === 'chapter' ? ` ch-tone ch-tone--${stop.chapter.id}` : ''}`} style={style}>
      <div className="stop-card__tag">
        {stop.kind === 'chapter' ? (
          <span className="stop-card__glyph" aria-hidden="true">
            <ChapterGlyph id={stop.chapter.id} px={1.6} />
          </span>
        ) : null}
        <span>{stopTag(stop)}</span>
        {isCurrent && <span className="stop-card__here">Bạn ở đây</span>}
      </div>
      {stop.kind === 'chapter' ? <ChapterCardBody stop={stop} /> : stop.kind === 'base' ? <BaseBody /> : <SummitBody />}
      {next && (
        <p className="stop-card__next">
          Tiếp theo: <strong>{next.kind === 'chapter' ? `${next.chapter.short} · ${CHAPTER_VI[next.chapter.id]}` : stopName(next)}</strong>
        </p>
      )}
    </div>
  )
}

function ChapterCardBody({ stop }: { stop: ChapterStop }) {
  const n = stop.problems.length
  const k = stop.solvedIds.length
  const verb = k === 0 ? 'Bắt đầu' : stop.complete ? 'Ôn lại' : 'Tiếp tục'
  return (
    <>
      <h2 className="stop-card__title">
        <span lang="en">{stop.chapter.title}</span>
        <span className="stop-card__vi">{CHAPTER_VI[stop.chapter.id]}</span>
      </h2>
      <p className="stop-card__counts">
        <span className="diff-dot diff-dot--easy">{stop.counts.easy} dễ</span>
        <span className="diff-dot diff-dot--medium">{stop.counts.medium} trung bình</span>
        <span className="diff-dot diff-dot--hard">{stop.counts.hard} khó</span>
      </p>
      <div className="stop-card__progress">
        <div className="bar" style={{ '--v': n ? k / n : 0, '--bar-color': 'var(--ch-ink)' } as CSSProperties}>
          <span className="bar__fill" />
        </div>
        <span className="stop-card__figure">
          Đã giải {k}/{n}
        </span>
      </div>
      <div className="stop-card__actions">
        {stop.next ? (
          <Link to={`/bai/${stop.next.id}`} className={buttonClass('primary', 'md', 'stop-card__go')}>
            {verb} →
          </Link>
        ) : null}
        <Link to={`/chuong/${stop.chapter.id}/tom-tat`} className="stop-card__link">
          Tóm tắt
        </Link>
        <Link to={`/chuong/${stop.chapter.id}`} className="stop-card__link">
          Danh sách bài
        </Link>
      </div>
      {stop.next && !stop.complete && (
        <p className="stop-card__up">
          Bài kế: <span lang="en">{stop.next.title}</span>
        </p>
      )}
    </>
  )
}

function BaseBody() {
  return (
    <>
      <h2 className="stop-card__title">Trại gốc</h2>
      <p className="stop-card__text">
        6 chặng theo slide bài giảng, {allProblems.length} bài. Mỗi chặng là một chuyên đề; đỉnh núi là đề thi thử 90 phút.
        Cuộn lên để leo.
      </p>
      <div className="stop-card__actions">
        <Link to={`/chuong/${CHAPTERS[0].id}/tom-tat`} className={buttonClass('primary', 'md', 'stop-card__go')}>
          Đọc tóm tắt chặng 1 →
        </Link>
        <Link to="/chuong" className="stop-card__link">
          Tất cả chuyên đề
        </Link>
      </div>
    </>
  )
}

function SummitBody() {
  return (
    <>
      <h2 className="stop-card__title">Thi thử 90 phút</h2>
      <p className="stop-card__text">
        {EXAM_QUESTIONS} câu theo cấu trúc đề thật, chấm bằng toàn bộ test (kể cả test ẩn). Đồng hồ và code được lưu nếu bạn tải lại trang.
      </p>
      <div className="stop-card__actions">
        <Link to="/thi" className={buttonClass('primary', 'md', 'stop-card__go')}>
          Vào phòng thi →
        </Link>
        <Link to="/lich-su" className="stop-card__link">
          Lịch sử thi
        </Link>
      </div>
    </>
  )
}

/* ============================ bottom bar ============================ */

function BottomBar({
  stop,
  index,
  count,
  onPrev,
  onNext,
  solved,
}: {
  stop: Stop
  index: number
  count: number
  onPrev: () => void
  onNext: () => void
  solved: string[]
}) {
  return (
    <nav className="path-bar" aria-label="Chặng đang xem">
      <button type="button" className="path-bar__step" onClick={onPrev} disabled={index === 0} aria-label="Xuống chặng dưới">
        <Chevron dir="down" />
      </button>
      <div className="path-bar__body">
        <span className="path-bar__name" aria-live="polite">
          <span className="path-bar__idx">
            {pad2(index)}/{pad2(count - 1)}
          </span>
          {stop.kind === 'chapter' ? `${stop.chapter.short} · ${stop.chapter.title}` : stopName(stop)}
        </span>
        {stop.kind === 'chapter' && stop.problems.length > 0 && (
          <ol className="path-bar__dots" aria-label={`Bài trong ${stop.chapter.short}`}>
            {stop.problems.map((p, i) => {
              const ok = solved.includes(p.id)
              return (
                <li key={p.id}>
                  <Link
                    to={`/bai/${p.id}`}
                    className={`path-dot${ok ? ' is-solved' : ''} path-dot--${p.difficulty}`}
                    aria-label={`Bài ${i + 1}: ${p.title}${ok ? ' (đã giải)' : ''}`}
                    title={p.title}
                  />
                </li>
              )
            })}
          </ol>
        )}
      </div>
      <button type="button" className="path-bar__step" onClick={onNext} disabled={index === count - 1} aria-label="Lên chặng trên">
        <Chevron dir="up" />
      </button>
    </nav>
  )
}

function Chevron({ dir }: { dir: 'up' | 'down' }) {
  const rows = dir === 'up' ? ['...#...', '..###..', '.##.##.', '##...##'] : ['##...##', '.##.##.', '..###..', '...#...']
  return <PixelArt sprite={rows} palette={{ '#': 'currentColor' }} px={2} />
}

/* ============================ side panel ============================ */

function PathPanel({
  open,
  onToggle,
  stops,
  current,
  focused,
  solvedCount,
  total,
  onPick,
}: {
  open: boolean
  onToggle: () => void
  stops: Stop[]
  current: number
  focused: number
  solvedCount: number
  total: number
  onPick: (i: number) => void
}) {
  const listId = 'path-panel-list'
  // Top of the mountain first, like the scene.
  const order = stops.map((s, i) => ({ s, i })).reverse()
  return (
    <aside className={`path-panel${open ? ' is-open' : ''}`} aria-label="Các chặng">
      <div className="path-panel__head">
        <h1 className="path-panel__title">Lộ trình</h1>
        <span className="path-panel__total">
          {solvedCount}/{total} bài
        </span>
        <button type="button" className="path-panel__toggle" aria-expanded={open} aria-controls={listId} onClick={onToggle}>
          <span className="visually-hidden">{open ? 'Thu gọn danh sách chặng' : 'Mở danh sách chặng'}</span>
          <Chevron dir={open ? 'up' : 'down'} />
        </button>
      </div>
      <ol id={listId} className="path-panel__list" hidden={!open}>
        {order.map(({ s, i }) => {
          const n = s.kind === 'chapter' ? s.problems.length : 0
          const k = s.kind === 'chapter' ? s.solvedIds.length : 0
          return (
            <li key={i}>
              <button
                type="button"
                className={`panel-stop${i === focused ? ' is-focused' : ''}${i === current ? ' is-current' : ''}${s.kind === 'chapter' ? ` ch-tone ch-tone--${s.chapter.id}` : ''}`}
                onClick={() => onPick(i)}
                aria-current={i === focused ? 'location' : undefined}
              >
                <span className="panel-stop__icon" aria-hidden="true">
                  {s.kind === 'chapter' ? (
                    <ChapterGlyph id={s.chapter.id} px={1.6} />
                  ) : (
                    <span className={`panel-stop__pip panel-stop__pip--${s.kind}`} />
                  )}
                </span>
                <span className="panel-stop__text">
                  <span className="panel-stop__name">
                    {s.kind === 'chapter' ? `${s.chapter.short} · ${CHAPTER_VI[s.chapter.id]}` : stopName(s)}
                  </span>
                  {s.kind === 'chapter' && (
                    <span className="panel-stop__meta">
                      <span className="bar bar--thin" style={{ '--v': n ? k / n : 0, '--bar-color': 'var(--ch-ink)' } as CSSProperties}>
                        <span className="bar__fill" />
                      </span>
                      <span className="panel-stop__count">
                        {k}/{n}
                      </span>
                    </span>
                  )}
                </span>
                {i === current && <span className="panel-stop__here">Bạn ở đây</span>}
              </button>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}
