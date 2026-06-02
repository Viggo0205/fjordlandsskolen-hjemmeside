import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function SubNav() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-16 z-30">
      <div className="max-w-6xl mx-auto px-4 flex gap-6 overflow-x-auto text-sm font-semibold">
        {[['#om', 'Om afdelingen'], ['#kontakt', 'Kontakt'], ['#personale', 'Personale'], ['#nyheder', 'Nyheder']].map(([href, label]) => (
          <a key={href} href={href} className="py-4 border-b-2 border-transparent hover:border-gray-800 hover:text-gray-800 text-gray-500 transition-colors whitespace-nowrap">
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default function SkuldelevPage() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main className="pt-16">

        {/* Hero */}
        <div
          className="w-full h-56 md:h-72 bg-cover bg-center relative"
          style={{ backgroundImage: `url('/images/FjordlandsskolenAfdelingSkuldelev.jpg')` }}
        >
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.35)' }} />
          <div className="relative z-10 w-full h-full flex items-end">
            <div className="max-w-6xl mx-auto px-4 pb-8 w-full">
              <span className="inline-block text-xs font-bold text-white px-3 py-1 rounded-full mb-2" style={{ backgroundColor: '#2d8a4e' }}>
                0. – 6. klasse
              </span>
              <h1 className="text-2xl md:text-4xl font-black text-white drop-shadow">Afdeling Skuldelev</h1>
            </div>
          </div>
        </div>

        <SubNav />

        {/* Om afdelingen */}
        <section id="om" className="bg-white py-14">
          <div className="max-w-6xl mx-auto px-4">
            <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Tilbage til forsiden
            </Link>
            <div className="grid md:grid-cols-3 gap-10">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-2xl font-black text-brand-nav">Om afdelingen</h2>
                <p className="text-gray-600 leading-relaxed">
                  Afdeling Skuldelev er en mindre og tæt sammenhængende afdeling, hvor alle
                  kender hinanden. Den unikke atmosfære giver eleverne en tryg og nær skolegang,
                  hvor der er plads til alle, og ingen falder igennem.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Afdelingen er en <span className="font-semibold text-gray-800">udeskole</span> — naturen indgår som en aktiv del af undervisningen,
                  og eleverne lærer både inde og ude. Det giver en anderledes og levende hverdag,
                  der styrker nysgerrighed, bevægelse og fællesskab.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Eleverne trives i et stærkt fællesskab med engagerede lærere og personale, der
                  kender den enkelte elev godt. Afdelingen samarbejder tæt med de andre afdelinger
                  om fælles projekter og arrangementer.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 space-y-4 text-sm border border-gray-100">
                <h3 className="font-black text-brand-nav text-base">Praktisk information</h3>
                <div><p className="font-semibold text-gray-700 mb-0.5">Adresse</p><p className="text-gray-500">Skuldelevvej 10</p><p className="text-gray-500">4050 Skibby</p></div>
                <div><p className="font-semibold text-gray-700 mb-0.5">Klassetrin</p><p className="text-gray-500">0. – 6. klasse</p></div>
                <div><p className="font-semibold text-gray-700 mb-0.5">Telefon</p><a href="tel:+4547352120" className="text-gray-700 hover:underline">+45 47 35 21 20</a></div>
                <div><p className="font-semibold text-gray-700 mb-0.5">E-mail</p><a href="mailto:fjordlandsskolen@frederikssund.dk" className="text-gray-700 hover:underline break-all">fjordlandsskolen@frederikssund.dk</a></div>
              </div>
            </div>
          </div>
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="bg-gray-50 py-14 border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-black text-brand-nav mb-8">Kontakt afdelingen</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-6 border border-gray-100 space-y-4 text-sm">
                  <div className="flex gap-3 items-start">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    <div><p className="font-semibold text-gray-800">Skuldelevvej 10</p><p className="text-gray-500">4050 Skibby</p></div>
                  </div>
                  <div className="flex gap-3 items-center">
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                    <a href="tel:+4547352120" className="text-gray-700 hover:underline">+45 47 35 21 20</a>
                  </div>
                  <div className="flex gap-3 items-center">
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    <a href="mailto:fjordlandsskolen@frederikssund.dk" className="text-gray-700 hover:underline break-all">fjordlandsskolen@frederikssund.dk</a>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-gray-100 text-sm">
                  <p className="font-semibold text-gray-800 mb-1">Åbningstider – kontor</p>
                  <p className="text-gray-500">Mandag – fredag: 08:00 – 15:00</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-4 text-sm">Send en besked</h3>
                <div className="space-y-3">
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Navn</label><div className="w-full h-9 rounded border border-gray-200 bg-gray-50" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">E-mail</label><div className="w-full h-9 rounded border border-gray-200 bg-gray-50" /></div>
                  <div><label className="block text-xs font-semibold text-gray-600 mb-1">Besked</label><div className="w-full h-24 rounded border border-gray-200 bg-gray-50" /></div>
                  <div className="w-28 h-9 rounded bg-gray-800 opacity-80" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Personale */}
        <section id="personale" className="bg-white py-14 border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-black text-brand-nav mb-8">Personale</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
              {[
                { name: 'Rie Koudal Hanegård', title: 'Pædagogisk leder', initials: 'RH' },
                { name: 'Kontaktperson', title: 'Sekretær', initials: 'SE' },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-4 bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-500 flex-shrink-0">{p.initials}</div>
                  <div><p className="font-semibold text-gray-800 text-sm">{p.name}</p><p className="text-xs text-gray-500">{p.title}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nyheder */}
        <section id="nyheder" className="bg-gray-50 py-14 border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-black text-brand-nav mb-8">Nyheder fra afdelingen</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { date: '25. maj 2026', title: 'Fællestur for alle klasser', body: 'I juni tager alle klasser på en fælles udflugt til Roskilde Fjord som del af naturuge.' },
                { date: '8. maj 2026', title: 'Nyt frikvartersprojekt', body: 'Eleverne har selv foreslået og planlagt nye legemuligheder i skolegården.' },
                { date: '1. maj 2026', title: 'Besøg af lokale håndværkere', body: 'Som del af "åben skole" besøgte lokale håndværkere skolen og fortalte om deres job.' },
              ].map((n) => (
                <div key={n.title} className="bg-white rounded-lg p-5 border border-gray-100">
                  <p className="text-xs text-gray-400 mb-2">{n.date}</p>
                  <h3 className="font-bold text-gray-800 text-sm mb-1">{n.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{n.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
