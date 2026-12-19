import { useState } from 'react'
import { restaurants, route, heroPhoto } from '../../demos/restaurants/data'

const demos = [
  ['Apex Global Motors', 'Luxury automobile export website.', '/demo/automobile', 'from-slate-400 to-slate-700'],
  ['Aurelia Estates', 'Premium real estate website.', '/demo/real-estate', 'from-amber-200 to-stone-500'],
  ['Nova Intelligence', 'AI automation and assistant demo.', '/demo/ai', 'from-[#171840] via-[#4c3789] to-[#11152d]'],
] as const

type WorkTab = 'completed' | 'demos'

export default function WorkProjects({ visible, isNight }: { visible: boolean; isNight: boolean }) {
  const [tab, setTab] = useState<WorkTab>('completed')
  if (!visible) return null

  const panel = isNight
    ? 'border-white/15 bg-[#131b2b]/90 text-[#fff8e7]'
    : 'border-white/80 bg-[#f7f5ef]/90 text-slate-700'

  return (
    <section className="pointer-events-none absolute inset-x-0 bottom-[4%] z-30 mx-auto max-w-4xl px-4 font-serif sm:px-6" aria-label="My Work">
      <div className={`pointer-events-auto max-h-[62dvh] overflow-y-auto rounded-2xl border px-5 py-4 shadow-xl backdrop-blur-md sm:px-7 sm:py-5 ${panel}`}>
        <div className="mb-4 flex flex-wrap items-center justify-center gap-3 sm:justify-between">
          <div role="tablist" aria-label="Project type" className={`flex gap-1 rounded-full p-1 ${isNight ? 'bg-white/10' : 'bg-slate-200/65'}`}>
            {([['completed', 'My Work'], ['demos', 'Demos']] as const).map(([id, label]) => (
              <button key={id} type="button" role="tab" id={`work-tab-${id}`} aria-selected={tab === id} aria-controls={`work-panel-${id}`}
                onClick={() => setTab(id)}
                className={`rounded-full px-4 py-2 text-sm transition-colors sm:text-base ${tab === id ? (isNight ? 'bg-[#e6d4b5] text-slate-900' : 'bg-slate-700 text-white') : 'opacity-80 hover:opacity-100'}`}>
                {label}
              </button>
            ))}
          </div>
          <span className="text-sm opacity-70">{tab === 'completed' ? 'Client projects' : 'Interactive design concepts'}</span>
        </div>

        {tab === 'completed' ? (
          <div role="tabpanel" id="work-panel-completed" aria-labelledby="work-tab-completed">
            <article className="grid gap-4 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-6">
              <div className={`flex min-h-28 flex-col items-center justify-center rounded-xl border p-4 text-center ${isNight ? 'border-white/15 bg-white/5' : 'border-slate-200 bg-white/60'}`}>
                <span className="text-3xl font-semibold tracking-[.10em]">WIN</span>
                <span className="mt-1 text-xs tracking-widest">INTERNATIONAL LTD.</span>
                <span className="mt-3 text-xs opacity-75">Kobe, Japan</span>
              </div>
              <div>
                <p className="mb-1 text-sm font-medium text-emerald-700 dark:text-emerald-300" style={{ color: isNight ? '#a7f3d0' : '#166534' }}>Completed</p>
                <h2 className="text-xl sm:text-2xl">Win International Ltd.</h2>
                <p className="mt-2 text-sm leading-relaxed sm:text-base">A bilingual corporate website for a Japanese export company specializing in used vehicles, industrial machinery and other goods. The project presents its product categories, international shipping and packing services, and enquiry information in a responsive layout.</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs sm:text-sm">
                  {['English & Japanese', 'Product catalogue', 'Shipping & packing', 'Responsive design'].map(item => (
                    <span key={item} className={`rounded-full border px-3 py-1 ${isNight ? 'border-white/15' : 'border-slate-300'}`}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        ) : (
          <div role="tabpanel" id="work-panel-demos" aria-labelledby="work-tab-demos" className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-3">
            {demos.map(([name, description, href, gradient]) => (
              <article key={name} className="text-center">
                {href !== '/demo/ai' ? <img src={href === '/demo/automobile' ? '/apex/road.jpg' : '/aurelia/hero.jpg'} alt={href === '/demo/automobile' ? 'Silver Lamborghini Aventador' : 'Modern residence with a pool'} loading="lazy" className="mx-auto aspect-video w-full max-w-56 rounded-md object-cover object-[center_70%]" />
                  : <div className={`mx-auto aspect-video w-full max-w-56 rounded-md bg-gradient-to-br ${gradient} opacity-85`} role="img" aria-label={`${name} preview thumbnail`} />}
                <h2 className="mt-3 text-lg">{name}</h2>
                <p className="mt-1 text-sm opacity-80">{description}</p>
                <a href={href} target="_blank" rel="noreferrer" className="mt-2 inline-block underline decoration-current/40 underline-offset-4">View Demo</a>
              </article>
            ))}
            </div>
            <section className="border-t border-current/20 pt-5" aria-label="Restaurant & Hospitality">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div><h2 className="text-lg font-semibold">Restaurant &amp; Hospitality</h2><p className="text-xs opacity-75" lang="ja">飲食店・ホスピタリティ</p></div>
                <a href="/demo/restaurants" className="text-sm underline underline-offset-4" target="_blank" rel="noreferrer">View collection ↗</a>
              </div>
              <div className="grid gap-5 sm:grid-cols-3">
                {restaurants.map(r => <article key={r.id} className="text-center">
                  <a href={route(r.id)} target="_blank" rel="noreferrer"><img src={heroPhoto(r)} alt={r.name + ' restaurant preview'} loading="lazy" className="mx-auto aspect-video w-full max-w-56 rounded-md object-cover" /></a>
                  <p className="mt-2 text-xs opacity-75">{r.category[0]}</p>
                  <h3 className="mt-1 text-lg">{r.name}</h3>
                  <p className="mt-1 text-sm opacity-80">{r.id === 'izakaya' ? 'Traditional Japanese dining and charcoal grill.' : r.id === 'fine' ? 'Seasonal Kyoto-inspired tasting experience.' : 'North and South Indian dining in Japan.'}</p>
                  <a href={route(r.id)} target="_blank" rel="noreferrer" className="mt-2 inline-block underline decoration-current/40 underline-offset-4">Live Demo ↗</a>
                </article>)}
              </div>
            </section>
          </div>
        )}
      </div>
    </section>
  )
}
