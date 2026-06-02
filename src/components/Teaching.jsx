const subjects = [
  { icon: '📐', title: 'Matematik & Naturfag', desc: 'Stærk faglighed med hands-on eksperimenter og problemløsning.' },
  { icon: '📖', title: 'Dansk & Litteratur', desc: 'Sprog, fortælling og formidling i alle former fra 1.–9. klasse.' },
  { icon: '🌍', title: 'Samfundsfag & Historie', desc: 'Vi forstår verden bedst ved at kende fortiden og nutiden.' },
  { icon: '🎨', title: 'Kreative fag', desc: 'Billedkunst, håndværk og design giver elever rum til at skabe.' },
  { icon: '💻', title: 'IT & Digital dannelse', desc: 'Kritisk og kreativ tilgang til teknologi og digitale medier.' },
  { icon: '⚽', title: 'Idræt & Bevægelse', desc: 'Sundhed, sammenhold og sportsglæde for alle elever.' },
]

export default function Teaching() {
  return (
    <section id="undervisning" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">Undervisning</span>
          <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-gray-900">Hvad underviser vi i?</h2>
          <p className="mt-3 text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
            Vi tilbyder en bred vifte af fag, der udvikler eleverne fagligt, socialt og personligt.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((s) => (
            <div
              key={s.title}
              className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-primary-200 hover:bg-primary-50 transition-all group"
            >
              <div className="text-3xl leading-none mt-0.5">{s.icon}</div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary-700 transition-colors">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
