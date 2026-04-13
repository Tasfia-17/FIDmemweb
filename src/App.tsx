import { Mail, Github, ChevronRight, ArrowRight } from 'lucide-react'

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P'

const VIDEOS = {
  hero:  `${CF}/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4`,
  about: `${CF}/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4`,
  nft1:  `${CF}/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4`,
  nft2:  `${CF}/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4`,
  nft3:  `${CF}/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4`,
  cta:   `${CF}/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4`,
}

const CARDS = [
  { video: VIDEOS.nft1, label: 'Agent Alice', tag: 'Trading Agent', score: '8.7' },
  { video: VIDEOS.nft2, label: 'Agent Bob',   tag: 'News Agent',    score: '9.0' },
  { video: VIDEOS.nft3, label: 'Agent Core',  tag: 'Memory Layer',  score: '8.2' },
]

const CONTACTS = [
  { Icon: Mail,   href: 'mailto:tassfiac29@gmail.com',        label: 'tassfiac29@gmail.com' },
  { Icon: Github, href: 'https://github.com/Tasfia-17/FIDmem', label: 'github / FIDmem' },
]

function VideoBg({ src }: { src: string }) {
  return (
    <video src={src} autoPlay loop muted playsInline
      className="absolute inset-0 w-full h-full object-cover" />
  )
}

function SocialStack({ vertical = false }: { vertical?: boolean }) {
  return (
    <div className={`flex ${vertical ? 'flex-col' : 'flex-row'} gap-3`}>
      {CONTACTS.map(({ Icon, href }, i) => (
        <a key={i} href={href} target="_blank" rel="noreferrer"
          className="liquid-glass rounded-[1rem] w-14 h-14 flex items-center justify-center hover:bg-white/10 transition-all duration-300 hover:scale-105">
          <Icon size={18} className="text-cream" />
        </a>
      ))}
    </div>
  )
}

export default function App() {
  return (
    <div className="bg-bg text-cream font-mono">

      {/* Grain texture */}
      <div className="fixed inset-0 z-50 pointer-events-none"
        style={{ backgroundImage: 'url(/texture.png)', backgroundSize: 'cover', mixBlendMode: 'lighten', opacity: 0.6 }} />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative w-full h-screen overflow-hidden rounded-b-[40px]">
        <VideoBg src={VIDEOS.hero} />

        {/* Dark gradient bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg/80 pointer-events-none" />

        <div className="relative z-10 h-full flex flex-col max-w-[1831px] mx-auto px-6 sm:px-10 lg:px-16">

          {/* Header */}
          <div className="flex items-center justify-between pt-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-neon/20 border border-neon/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              </div>
              <span className="font-grotesk text-[15px] uppercase text-cream tracking-[0.15em]">FIDmem</span>
            </div>

            {/* Contact pill — desktop */}
            <div className="hidden lg:flex items-center gap-8 liquid-glass rounded-full px-10 py-5">
              {CONTACTS.map(({ Icon, href, label }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                  className="font-grotesk text-[12px] uppercase text-cream/80 hover:text-neon transition-colors flex items-center gap-2 tracking-wider">
                  <Icon size={13} />{label}
                </a>
              ))}
            </div>

            {/* Tag */}
            <div className="hidden lg:flex items-center gap-2 liquid-glass rounded-full px-5 py-2">
              <div className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />
              <span className="font-mono text-[11px] text-neon/80 uppercase tracking-widest">Live on Farcaster</span>
            </div>
          </div>

          {/* Hero body */}
          <div className="flex-1 flex items-end pb-16 lg:pb-20">
            <div className="w-full flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

              {/* Main heading */}
              <div className="relative">
                {/* Eyebrow */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px w-12 bg-neon/60" />
                  <span className="font-mono text-[11px] uppercase text-neon/80 tracking-[0.2em]">Cross-agent memory protocol</span>
                </div>

                <h1 className="font-grotesk text-[44px] sm:text-[64px] md:text-[80px] lg:text-[96px] uppercase leading-[0.95] text-cream">
                  Agents that<br />
                  <span className="relative inline-block">
                    remember
                    <span className="absolute -right-2 -top-6 font-condiment text-[28px] sm:text-[40px] text-neon -rotate-2 opacity-90"
                      style={{ mixBlendMode: 'exclusion' }}>always</span>
                  </span><br />
                  ( every )<br />
                  interaction
                </h1>

                {/* Mobile contacts */}
                <div className="flex gap-3 mt-8 lg:hidden">
                  <SocialStack />
                </div>
              </div>

              {/* Right side — stats + CTA */}
              <div className="flex flex-col gap-6 lg:items-end lg:max-w-[340px]">
                <p className="font-mono text-[13px] text-cream/60 uppercase leading-relaxed lg:text-right">
                  Persistent memory for every Farcaster agent. Keyed by FID. Controlled by you.
                </p>

                {/* Stats row */}
                <div className="flex gap-6 lg:justify-end">
                  {[['1000+','Developers'],['20+','Active Agents'],['$0.001','Per Read']].map(([val, lbl]) => (
                    <div key={lbl} className="flex flex-col">
                      <span className="font-grotesk text-[22px] text-neon leading-none">{val}</span>
                      <span className="font-mono text-[10px] text-cream/40 uppercase tracking-wider mt-1">{lbl}</span>
                    </div>
                  ))}
                </div>

                <a href="https://github.com/Tasfia-17/FIDmem" target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 liquid-glass rounded-full px-7 py-4 hover:bg-white/10 transition-all duration-300 group">
                  <span className="font-grotesk text-[13px] uppercase tracking-wider text-cream">View on GitHub</span>
                  <ArrowRight size={14} className="text-neon group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop social — top right */}
        <div className="hidden lg:flex absolute top-8 right-16 z-10">
          <SocialStack vertical />
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-screen overflow-hidden">
        <VideoBg src={VIDEOS.about} />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-bg/40 pointer-events-none" />

        <div className="relative z-10 max-w-[1831px] mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-32 flex flex-col justify-between min-h-screen">

          {/* Top label */}
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-cream/30" />
            <span className="font-mono text-[11px] uppercase text-cream/40 tracking-[0.2em]">About the protocol</span>
          </div>

          {/* Center content */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-16 py-16">
            <div className="relative">
              <h2 className="font-grotesk text-[36px] sm:text-[52px] lg:text-[68px] uppercase leading-[0.95] text-cream">
                The memory<br />
                layer agents<br />
                <span className="relative">
                  were missing
                  <span className="absolute -right-4 -bottom-2 font-condiment text-[32px] sm:text-[48px] lg:text-[64px] text-neon rotate-1 opacity-90 pointer-events-none"
                    style={{ mixBlendMode: 'exclusion' }}>FIDmem</span>
                </span>
              </h2>
            </div>

            <div className="lg:max-w-[380px] flex flex-col gap-8">
              {[
                ['Write once', 'Agent Alice stores your risk tolerance, preferred chains, and token preferences.'],
                ['Read anywhere', 'Agent Bob — a completely different agent — reads Alice\'s memories and personalizes its response.'],
                ['You control access', 'Grant or revoke agent permissions through the Farcaster Snap. No accounts. No billing.'],
              ].map(([title, desc]) => (
                <div key={title} className="flex gap-4">
                  <div className="w-1 rounded-full bg-neon/40 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-grotesk text-[13px] uppercase text-neon/80 tracking-wider mb-1">{title}</p>
                    <p className="font-mono text-[13px] text-cream/60 leading-relaxed uppercase">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom decorative row */}
          <div className="flex justify-between items-end">
            <p className="font-mono text-[12px] uppercase text-cream/8 max-w-[240px] leading-relaxed opacity-10">
              Cross-agent memory keyed to Farcaster FIDs. Any agent writes. Any agent reads. You control access.
            </p>
            <div className="hidden lg:flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase text-cream/30 tracking-widest">Built at FarHack 2026</span>
              <div className="h-px w-16 bg-cream/20" />
            </div>
          </div>
        </div>
      </section>

      {/* ── AGENT SHOWCASE ────────────────────────────────────────────────── */}
      <section className="bg-bg w-full py-20 lg:py-32">
        <div className="max-w-[1831px] mx-auto px-6 sm:px-10 lg:px-16">

          {/* Section header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-neon/60" />
                <span className="font-mono text-[11px] uppercase text-neon/70 tracking-[0.2em]">Demo agents</span>
              </div>
              <h2 className="font-grotesk text-[36px] sm:text-[52px] lg:text-[64px] uppercase leading-[0.95] text-cream">
                See the<br />
                <span className="font-condiment text-neon not-uppercase text-[40px] sm:text-[58px] lg:text-[72px]">memory </span>
                <span className="font-grotesk uppercase">in action</span>
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3">
              <p className="font-mono text-[12px] uppercase text-cream/50 max-w-[280px] lg:text-right leading-relaxed">
                Alice stores it. Bob reads it. That's FIDmem — cross-agent memory sharing that actually works.
              </p>
              <a href="https://github.com/Tasfia-17/FIDmem" target="_blank" rel="noreferrer"
                className="flex flex-col items-start lg:items-end gap-1 group">
                <div className="flex items-center gap-2">
                  <span className="font-grotesk text-[28px] sm:text-[40px] lg:text-[52px] uppercase text-cream leading-none">VIEW</span>
                  <div className="flex flex-col leading-tight">
                    <span className="font-grotesk text-[18px] sm:text-[26px] lg:text-[32px] uppercase text-cream">ALL</span>
                    <span className="font-grotesk text-[18px] sm:text-[26px] lg:text-[32px] uppercase text-cream">AGENTS</span>
                  </div>
                </div>
                <div className="bg-neon h-[5px] lg:h-[8px] w-full group-hover:w-3/4 transition-all duration-500" />
              </a>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CARDS.map(({ video, label, tag, score }, i) => (
              <div key={i}
                className="liquid-glass rounded-[32px] p-5 hover:bg-white/5 transition-all duration-500 group cursor-pointer">

                {/* Video */}
                <div className="relative w-full pb-[100%] rounded-[22px] overflow-hidden">
                  <video src={video} autoPlay loop muted playsInline
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  {/* Tag badge */}
                  <div className="absolute top-4 left-4 liquid-glass rounded-full px-3 py-1.5">
                    <span className="font-mono text-[10px] uppercase text-cream/70 tracking-wider">{tag}</span>
                  </div>
                </div>

                {/* Card footer */}
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="font-grotesk text-[15px] uppercase text-cream tracking-wide">{label}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono text-[10px] text-cream/40 uppercase tracking-wider">Memory score</span>
                      <span className="font-grotesk text-[13px] text-neon">{score}</span>
                    </div>
                  </div>
                  <button className="w-11 h-11 rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-purple-500/40 hover:scale-110 hover:shadow-purple-500/70 transition-all duration-300">
                    <ChevronRight size={18} className="text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* How it works strip */}
          <div className="mt-20 liquid-glass rounded-[28px] p-8 lg:p-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
              {[
                ['01', 'Agent authenticates', 'ERC-8004 identity verified on Base mainnet via viem.'],
                ['02', 'x402 micropayment', 'Agent auto-pays $0.001 USDC per read, $0.002 per write. No billing.'],
                ['03', 'Memory returned', 'Turso returns the stored context. Round-trip under 2 seconds.'],
              ].map(([num, title, desc]) => (
                <div key={num} className="lg:px-10 first:lg:pl-0 last:lg:pr-0 flex flex-col gap-3">
                  <span className="font-condiment text-[40px] text-neon/40 leading-none">{num}</span>
                  <p className="font-grotesk text-[14px] uppercase text-cream tracking-wide">{title}</p>
                  <p className="font-mono text-[12px] text-cream/50 uppercase leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden">
        <video src={VIDEOS.cta} autoPlay loop muted playsInline className="w-full h-auto block" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-bg/20 via-transparent to-bg/60 pointer-events-none" />

        {/* Text — right aligned */}
        <div className="absolute inset-0 flex items-center justify-end lg:pr-[18%] px-8">
          <div className="relative text-right">
            <span className="absolute -top-10 left-0 font-condiment text-[20px] sm:text-[36px] lg:text-[72px] text-neon opacity-80 pointer-events-none whitespace-nowrap"
              style={{ mixBlendMode: 'exclusion' }}>
              Go beyond
            </span>
            <h2 className="font-grotesk text-[18px] sm:text-[34px] lg:text-[62px] uppercase leading-[0.95] text-cream">
              <span className="block mb-3 sm:mb-6 lg:mb-10">BUILD WITH US.</span>
              AGENTS THAT REMEMBER.<br />
              USERS WHO CONTROL.<br />
              MEMORY FOR FARCASTER.
            </h2>
            <div className="flex justify-end gap-4 mt-6 sm:mt-10">
              <a href="https://github.com/Tasfia-17/FIDmem" target="_blank" rel="noreferrer"
                className="liquid-glass rounded-full px-6 py-3 flex items-center gap-2 hover:bg-white/10 transition-all duration-300 group">
                <Github size={14} className="text-cream" />
                <span className="font-grotesk text-[11px] uppercase tracking-wider text-cream">GitHub</span>
                <ArrowRight size={12} className="text-neon group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="mailto:tassfiac29@gmail.com"
                className="liquid-glass rounded-full px-6 py-3 flex items-center gap-2 hover:bg-white/10 transition-all duration-300 group">
                <Mail size={14} className="text-cream" />
                <span className="font-grotesk text-[11px] uppercase tracking-wider text-cream">Contact</span>
                <ArrowRight size={12} className="text-neon group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Social stack — bottom left */}
        <div className="absolute left-[8%] bottom-[12%] sm:bottom-[16%] lg:bottom-[20%] z-10">
          <div className="liquid-glass rounded-[1.25rem] overflow-hidden">
            {CONTACTS.map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer"
                className={`flex items-center justify-center hover:bg-white/10 transition-colors
                  w-[14vw] sm:w-[10rem] lg:w-[14rem]
                  h-[14vw] sm:h-[4rem] lg:h-[5rem]
                  ${i < CONTACTS.length - 1 ? 'border-b border-white/10' : ''}`}>
                <Icon size={18} className="text-cream" />
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
