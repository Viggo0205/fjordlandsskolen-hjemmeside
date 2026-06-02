import { Link } from 'react-router-dom'

const schools = [
  {
    name: 'Afdeling Skibby',
    classes: '0. – 9. klasse',
    address: 'Selsøvej 16, 4050 Skibby',
    description:
      'Vores største afdeling med alle klassetrin fra børnehaveklasse til 9. klasse. Her finder du også skolens administration og fællesfaciliteter.',
    href: '/skibby',
    borderColor: '#0071b3',
    badgeBg: '#0071b3',
    image: null,
    overlayColor: 'rgba(230, 243, 251, 0.75)',
  },
  {
    name: 'Afdeling Dalby',
    classes: '0. – 6. klasse',
    address: 'Dalby Bygade 30, 4050 Skibby',
    description:
      'En hyggelig afdeling med fokus på de yngre årgange. Her skabes stærkt fundament for læring i trygge og overskuelige rammer tæt på naturen.',
    href: '/dalby',
    borderColor: '#e8671a',
    badgeBg: '#e8671a',
    image: '/images/FjordlandsSkolenAfdelingDalby.jpg',
    overlayColor: 'rgba(255, 255, 255, 0.65)',
  },
  {
    name: 'Afdeling Skuldelev',
    classes: '0. – 6. klasse',
    address: 'Skuldelevvej 10, 4050 Skibby',
    description:
      'En mindre og tæt sammenhængende afdeling, hvor alle kender hinanden. Eleverne trives i et stærkt fællesskab med engagerede lærere og personale.',
    href: '/skuldelev',
    borderColor: '#2d8a4e',
    badgeBg: '#2d8a4e',
    image: '/images/FjordlandsskolenAfdelingSkuldelev.jpg',
    overlayColor: 'rgba(255, 255, 255, 0.65)',
  },
]

const HouseIcon = () => (
  <svg className="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
      d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6}
      d="M9 21V12h6v9" />
  </svg>
)

export default function Schools() {
  return (
    <section className="py-14 bg-brand-body">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-black text-brand-nav mb-2">Vores tre afdelinger</h2>
        <p className="text-gray-500 mb-8 text-sm">
          Fjordlandsskolen består af tre afdelinger — klik på en afdeling for at læse mere.
        </p>

        <div className="grid md:grid-cols-3 gap-5">
          {schools.map((school) => (
            <Link
              key={school.name}
              to={school.href}
              className="group block rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden relative"
              style={{ borderTop: `4px solid ${school.borderColor}` }}
            >
              {/* Blurred background image */}
              {school.image && (
                <div
                  className="absolute inset-0 bg-cover bg-center scale-110"
                  style={{
                    backgroundImage: `url(${school.image})`,
                    filter: 'blur(0px)',
                  }}
                />
              )}
              {/* Colour overlay (white tint for readability) */}
              <div
                className="absolute inset-0"
                style={{ backgroundColor: school.overlayColor }}
              />

              {/* Card content */}
              <div className="relative z-10 p-6">
                {/* Badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center bg-white/60">
                    <HouseIcon />
                  </div>
                  <span
                    className="text-xs font-bold text-white px-3 py-1 rounded-full"
                    style={{ backgroundColor: school.badgeBg }}
                  >
                    {school.classes}
                  </span>
                </div>

                <h3 className="text-lg font-black text-brand-nav group-hover:text-brand-blue transition-colors mb-1">
                  {school.name}
                </h3>

                <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {school.address}
                </p>

                <p className="text-sm text-gray-600 leading-relaxed mb-5">
                  {school.description}
                </p>

                <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue group-hover:underline">
                  Læs mere
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
