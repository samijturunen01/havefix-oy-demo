import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Diamond } from '../components/Diamond'
import { CallLink, QuoteLink } from '../components/ui'
import { services } from '../data/services'

export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="relative mx-auto flex aspect-square w-full max-w-[18rem] items-center justify-center sm:max-w-[22rem] lg:order-2 lg:col-span-5 lg:max-w-none">
          <Diamond className="absolute inset-0 h-full w-full text-orange" strokeWidth={1.5} />
          <p className="display text-[clamp(4.5rem,12vw,9rem)] text-white" aria-hidden="true">
            404
          </p>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow text-steel">Virhe 404</p>
          <h1 className="display mt-4 text-[clamp(2.75rem,7vw,5.5rem)]">Tätä sivua ei löytynyt</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            Sivu on ehkä siirtynyt, tai osoitteessa on kirjoitusvirhe. Fiksaamo on silti paikallaan – valitse alta, mihin jatketaan.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <QuoteLink location="not_found" />
            <CallLink location="not_found" />
          </div>
          <nav aria-label="Jatka sivustolla" className="mt-12 border-t border-white/10 pt-8">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              <li>
                <Link to="/" className="group inline-flex items-center gap-2 font-semibold hover:text-orange">
                  Etusivulle <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" />
                </Link>
              </li>
              <li>
                <Link to="/palvelut" className="group inline-flex items-center gap-2 font-semibold hover:text-orange">
                  Kaikki palvelut <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" />
                </Link>
              </li>
              {services.slice(0, 4).map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="text-mist hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  )
}
