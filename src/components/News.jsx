const news = [
  {
    date: '28. maj 2026',
    tag: 'Besked til forældre',
    title: 'Elevernes mulighed for at forlade skolens område i skoletiden',
    excerpt:
      'Vi minder om reglerne for, hvornår elever må forlade skolens område i løbet af skoledagen. Læs vores retningslinjer her.',
  },
  {
    date: '15. maj 2026',
    tag: 'Arrangement',
    title: 'Sommerfest for alle elever og forældre',
    excerpt:
      'Kom og fejr skoleårets afslutning til vores traditionsrige sommerfest på skolens grønne arealer. Der er underholdning for alle aldre.',
  },
  {
    date: '2. maj 2026',
    tag: 'Undervisning',
    title: 'Nyt valgfag: Digital Formgivning fra august',
    excerpt:
      'Fra næste skoleår tilbyder vi det nye valgfag Digital Formgivning for 7.–9. klasse. Tilmeldingsfristen er 1. juli.',
  },
]

export default function News() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6 md:mb-12">
          <div>
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">Nyheder</span>
            <h2 className="mt-2 text-4xl font-extrabold text-gray-900">Seneste nyt</h2>
          </div>
          <a href="#" className="hidden sm:inline-flex items-center gap-1 text-primary-600 font-semibold hover:underline text-sm">
            Se alle nyheder
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-7 flex flex-col gap-3 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                  {item.tag}
                </span>
                <time className="text-xs text-gray-400">{item.date}</time>
              </div>
              <h3 className="text-lg font-bold text-gray-900 leading-snug">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">{item.excerpt}</p>
              <span className="text-sm font-semibold text-primary-700 hover:underline mt-1 self-start">
                Læs mere →
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
