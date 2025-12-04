import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0c0c0c] text-zinc-900 dark:text-zinc-100 font-sans transition-colors duration-300">
      {/* Subtle grid background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      
      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <main className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:py-32">
        {/* Header */}
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium tracking-widest text-zinc-500 uppercase">
              AI & Automation Studio
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
            Framework Data Labs
          </h1>
          <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            An AI, automation, and data studio
          </p>
        </header>

        {/* About */}
        <section className="mb-24">
          <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-3xl">
            Framework Data Labs builds custom AI and automation tools for internal teams. 
            We combine practical technical product experience with fast, repeatable delivery—producing 
            real systems, not slide decks. Our work ranges from focused diagnostics to full builds 
            and ongoing advisory, giving teams the clarity, architecture, and working software they 
            need to move faster.
          </p>
        </section>

        {/* Offerings */}
        <section className="mb-24">
          <h2 className="text-xs font-medium tracking-widest text-zinc-500 uppercase mb-8">
            What We Build
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="group p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm dark:shadow-none transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Automation & AI Systems</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Internal agents, workflow automation, customer models, simulations, classification engines.
              </p>
            </div>

            <div className="group p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm dark:shadow-none transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Technical Product Work</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Roadmaps, build scopes, architecture assessments, integration plans, due diligence.
              </p>
            </div>

            <div className="group p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-sm dark:shadow-none transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Special Projects</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Heavy data pipelines, stress-test frameworks, self-hosted LLM deployments, custom research systems.
              </p>
            </div>
          </div>
        </section>

        {/* Engagement Types */}
        <section className="mb-24">
          <h2 className="text-xs font-medium tracking-widest text-zinc-500 uppercase mb-8">
            How We Work
          </h2>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/50 hover:bg-white dark:hover:bg-zinc-900/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    1–2 weeks
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Diagnostic</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Rapid assessment producing a technical map, bottleneck analysis, automation opportunities, and a build-ready plan.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/50 hover:bg-white dark:hover:bg-zinc-900/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20">
                    4–8 weeks
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Builds</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Delivery of a working system shipped with documentation and handoff. Systems include agents, workflows, feature dashboards, or specialized engines.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/50 hover:bg-white dark:hover:bg-zinc-900/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    Monthly
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Advisory</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Continuous guidance, iteration, prototyping, and roadmap support for teams integrating AI or scaling internal tools.
                  </p>
                </div>
              </div>
            </div>
        </div>
        </section>

        {/* CTA */}
        <section className="text-center py-16 border-t border-zinc-200 dark:border-zinc-800">
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-4">
            Ready to build something?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-md mx-auto">
            Let's talk about what you're working on and how we can help.
          </p>
          <a
            href="mailto:hello@frameworkdatalabs.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold text-sm hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Get in Touch
          </a>
        </section>

        {/* Footer */}
        <footer className="pt-12 text-center">
          <p className="text-xs text-zinc-500 dark:text-zinc-600">
            © {new Date().getFullYear()} Framework Data Labs
          </p>
        </footer>
      </main>
    </div>
  );
}
