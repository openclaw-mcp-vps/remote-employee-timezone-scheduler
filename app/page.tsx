export default function Home() {
  const faqs = [
    {
      q: 'How does the timezone scheduling engine work?',
      a: 'TimeSync analyzes each team member\'s timezone and configured work hours, then calculates overlapping windows where everyone is available during their normal working day — scoring each slot for fairness and convenience.'
    },
    {
      q: 'Which calendar integrations are supported?',
      a: 'TimeSync connects with Google Calendar and Microsoft Outlook to read real availability, so suggested meeting times automatically avoid existing conflicts and blocked time.'
    },
    {
      q: 'Can I customize work preferences per team member?',
      a: 'Yes. Each team member can set preferred hours, days they prefer not to meet, and focus-time blocks. The scheduler respects these preferences when ranking available windows.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          Remote Team Scheduling
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Schedule meetings across<br />
          <span className="text-[#58a6ff]">global remote teams</span> intelligently
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-8">
          TimeSync maps your team&apos;s timezones, finds optimal meeting windows, respects individual work preferences, and checks real calendar availability — so every meeting time is fair.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Scheduling — $11/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🌍', title: 'Timezone Mapping', desc: 'Visualize your entire team across every timezone at a glance.' },
            { icon: '📅', title: 'Calendar Integration', desc: 'Reads real availability from Google Calendar and Outlook.' },
            { icon: '⚖️', title: 'Fair Scheduling', desc: 'Scores meeting windows so no single timezone always bears the burden.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$11<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need for distributed team scheduling</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited team members & timezones',
              'Google Calendar & Outlook integration',
              'Configurable work preferences per member',
              'Optimal window scoring & ranking',
              'One-click meeting invites',
              'Priority email support'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started Now
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} TimeSync. Built for distributed teams worldwide.
      </footer>
    </main>
  )
}
