const stats = [
  { value: '600+', label: 'Elever' },
  { value: '60+', label: 'Medarbejdere' },
  { value: '0–9', label: 'Klassetrin' },
  { value: '1960', label: 'Grundlagt' },
]

const values = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Fællesskab',
    desc: 'Vi tror på at stærke relationer og et trygt læringsmiljø er fundamentet for god undervisning.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: 'Læring',
    desc: 'Engagerende undervisning tilpasset den enkelte elev — fra faglig fordybelse til kreativ udfoldelse.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Trivsel',
    desc: 'Elevernes trivsel og velvære er altid i centrum — vi arbejder aktivt med antimobning og inkludering.',
  },
]

export default function About() {
  return (
    <section id="vores-skole" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-widest">Vores skole</span>
          <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-gray-900">Hvem er vi?</h2>
          <p className="mt-3 text-base md:text-lg text-gray-500 max-w-2xl mx-auto">
            Fjordlandsskolen er en folkeskole beliggende i hjertet af Skibby med smukke omgivelser tæt på fjorden.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 md:mb-20">
          {stats.map((s) => (
            <div key={s.label} className="text-center p-6 rounded-2xl bg-primary-50 border border-primary-100">
              <div className="text-4xl font-extrabold text-primary-700">{s.value}</div>
              <div className="mt-1 text-sm text-gray-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div key={v.title} className="p-5 md:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center mb-5">
                {v.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{v.title}</h3>
              <p className="text-gray-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
