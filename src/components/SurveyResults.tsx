const stats = [
  {
    value: "59%",
    label: "use AI tools daily or almost all the time in their software work",
  },
  {
    value: "77%",
    label: "say the heaviest work is often verifying the solution, not producing it",
  },
  {
    value: "54%",
    label: "feel their pace of work has accelerated with AI",
  },
  {
    value: "59%",
    label: "feel AI weakens their grasp of how a solution has been implemented",
  },
];

const SurveyResults = () => {
  const href = `${import.meta.env.BASE_URL}survey/`;

  return (
    <section
      id="survey"
      aria-labelledby="survey-heading"
      className="relative bg-midnight overflow-hidden py-16 border-b border-white/5"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-midnight via-gray-900 to-midnight opacity-50 z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent blur-sm z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-neon-gold font-mono text-xs uppercase tracking-[0.3em] font-bold opacity-80">
            Survey results
          </span>
        </div>

        <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2
              id="survey-heading"
              className="text-3xl md:text-4xl font-serif font-bold text-white mb-4"
            >
              How is AI transforming software work?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              In autumn 2026 we asked 318 software professionals in Finland how
              AI is changing their work. AI is making many tasks smoother, but
              verification, the pace of work and maintaining expertise are
              emerging as new challenges.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((s) => (
              <li
                key={s.label}
                className="bg-midnight/60 border border-white/10 rounded-xl p-6"
              >
                <p className="text-4xl font-serif font-bold text-hologram-cyan mb-2">
                  {s.value}
                </p>
                <p className="text-sm text-gray-300 leading-snug">{s.label}</p>
              </li>
            ))}
          </ul>

          <div className="text-center">
            <a
              href={href}
              className="inline-flex items-center gap-2 rounded-full border border-neon-gold/60 px-6 py-3 text-sm font-medium text-white hover:bg-neon-gold/10 hover:border-neon-gold transition-colors"
            >
              Read the full results
              <span aria-hidden="true">→</span>
            </a>
            <p className="mt-3 text-xs text-gray-500">
              In English and Finnish · Suomeksi ja englanniksi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SurveyResults;
