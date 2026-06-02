const locations = [
  {
    name: 'Afdeling Skibby',
    classes: '0. – 9. klasse',
    address: ['Selsøvej 16', '4050 Skibby'],
    color: '#0071b3',
    href: '/skibby',
  },
  {
    name: 'Afdeling Dalby',
    classes: '0. – 6. klasse',
    address: ['Dalby Bygade 30', '4050 Skibby'],
    color: '#e8671a',
    href: '/dalby',
  },
  {
    name: 'Afdeling Skuldelev',
    classes: '0. – 6. klasse',
    address: ['Skuldelevvej 10', '4050 Skibby'],
    color: '#2d8a4e',
    href: '/skuldelev',
  },
]

export default function Contact() {
  return (
    <section id="kontakt" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <span className="text-brand-blue font-semibold text-sm uppercase tracking-widest">Kontakt</span>
          <h2 className="mt-2 text-3xl font-black text-brand-nav">Find os</h2>
          <p className="mt-2 text-gray-500 text-sm max-w-xl">
            Fjordlandsskolen har tre afdelinger. Vælg den relevante afdeling nedenfor for adresse og kontaktoplysninger.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {locations.map((loc) => (
            <div key={loc.name} className="bg-white rounded-lg p-6 shadow-sm border-t-4" style={{ borderColor: loc.color }}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-black text-brand-nav">{loc.name}</h3>
                <span className="text-xs font-bold text-white px-2.5 py-1 rounded-full" style={{ backgroundColor: loc.color }}>
                  {loc.classes}
                </span>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-500 mb-4">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  {loc.address.map((line) => <p key={line}>{line}</p>)}
                </div>
              </div>
              <a href={loc.href} className="text-sm font-bold hover:underline" style={{ color: loc.color }}>
                Se afdelingens side →
              </a>
            </div>
          ))}
        </div>

        {/* Ledelse */}
        <div className="bg-white rounded-lg p-6 shadow-sm grid sm:grid-cols-2 gap-6 text-sm mb-4">
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-sm font-bold text-gray-500">KB</div>
            <div>
              <p className="font-bold text-brand-nav mb-0.5">Skoleleder</p>
              <p className="text-gray-700">Klaus Peder Bertelsen</p>
              <a href="mailto:kpber@frederikssund.dk" className="text-brand-blue hover:underline text-xs">kpber@frederikssund.dk</a>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-sm font-bold text-gray-500">JP</div>
            <div>
              <p className="font-bold text-brand-nav mb-0.5">Administrativ leder</p>
              <p className="text-gray-700">Jimmy Petersen</p>
              <a href="mailto:jdpet@frederikssund.dk" className="text-brand-blue hover:underline text-xs">jdpet@frederikssund.dk</a>
            </div>
          </div>
        </div>

        {/* Shared contact info */}
        <div className="bg-white rounded-lg p-6 shadow-sm grid sm:grid-cols-3 gap-6 text-sm">
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-lg bg-brand-blueLight flex items-center justify-center flex-shrink-0 text-brand-blue">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-brand-nav mb-0.5">Telefon</p>
              <a href="tel:+4547352120" className="text-brand-blue hover:underline">+45 47 35 21 20</a>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-lg bg-brand-blueLight flex items-center justify-center flex-shrink-0 text-brand-blue">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-brand-nav mb-0.5">E-mail</p>
              <a href="mailto:fjordlandsskolen@frederikssund.dk" className="text-brand-blue hover:underline break-all">
                fjordlandsskolen@frederikssund.dk
              </a>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 text-blue-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </div>
            <div>
              <p className="font-bold text-brand-nav mb-0.5">Facebook</p>
              <a href="https://www.facebook.com/Fjordlandsskolen.afd.Skibby/" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">
                Følg os på Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
