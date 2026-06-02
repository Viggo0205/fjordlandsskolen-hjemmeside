export default function Hero() {
  return (
    <section className="relative pt-16">
      {/* Hero banner image - original orange chrysanthemum */}
      <div
        className="w-full h-72 md:h-96 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://fjordlandsskolen.aula.dk/sites/fjordlandsskolen.aula.dk/files/styles/crop/public/arkiv/Billeder/Forside/Chrysanthemum_0.jpg?h=ba408cb2&itok=q_ltLf4x')`,
        }}
        role="img"
        aria-label="Fjordlandsskolen forsidebillede"
      />

      {/* Welcome band */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
          <h1 className="text-3xl md:text-4xl font-black text-brand-nav mb-3">
            Velkommen til Fjordlandsskolen
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl leading-relaxed">
            Fjordlandsskolen er en skole med tre afdelinger i Frederikssund Kommune —
            tæt på hinanden og tæt på fjorden. Vi skaber trygge rammer for læring og trivsel
            fra 0. til 9. klasse.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-7">
            <a
              href="#vores-skole"
              className="inline-block px-6 py-2.5 bg-brand-blue text-white text-sm font-bold rounded hover:bg-brand-blueDark transition-colors"
            >
              Lær os at kende
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
