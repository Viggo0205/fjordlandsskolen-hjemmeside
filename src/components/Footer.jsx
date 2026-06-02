export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                FS
              </div>
              <span className="text-lg font-bold">Fjordlandsskolen</span>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed max-w-xs">
              En folkeskole med hjerte i Skibby — vi uddanner og inspirerer morgendagens unge borgere.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.facebook.com/Fjordlandsskolen.afd.Skibby/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300 mb-4">Navigation</p>
            <ul className="space-y-2 text-sm text-blue-200">
              {['Vores skole', 'Undervisning', 'Skolebestyrelsen', 'Kontakt'].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(/ /g, '-')}`} className="hover:text-white transition">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300 mb-4">Information</p>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><a href="#" className="hover:text-white transition">Sitemap</a></li>
              <li><a href="#" className="hover:text-white transition">Cookie politik</a></li>
              <li>
                <a href="https://www.aula.dk" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  Aula login
                </a>
              </li>
            </ul>
            <div className="mt-4 text-xs text-blue-300/70">
              <p>EAN NR.: 5798008038419</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-blue-300/60">
          <p>© {new Date().getFullYear()} Fjordlandsskolen — Frederikssund Kommune</p>
          <p>Selsøvej 16, 4050 Skibby</p>
        </div>
      </div>
    </footer>
  )
}
