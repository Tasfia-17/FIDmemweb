import { Mail, Github, ChevronRight } from 'lucide-react'

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P'

const VIDEOS = {
  hero:    `${CF}/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4`,
  about:   `${CF}/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4`,
  nft1:    `${CF}/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4`,
  nft2:    `${CF}/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4`,
  nft3:    `${CF}/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4`,
  cta:     `${CF}/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4`,
}

const NFT_CARDS = [
  { video: VIDEOS.nft1, score: '8.7/10' },
  { video: VIDEOS.nft2, score: '9/10' },
  { video: VIDEOS.nft3, score: '8.2/10' },
]

const SOCIAL_ICONS = [
  { Icon: Mail,   href: 'mailto:tassfiac29@gmail.com' },
  { Icon: Github, href: 'https://github.com/Tasfia-17/FIDmem' },
]

function SocialStack({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {SOCIAL_ICONS.map(({ Icon, href }, i) => (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="liquid-glass rounded-[1rem] w-14 h-14 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <Icon size={20} className="text-cream" />
        </a>
      ))}
    </div>
  )
}

function VideoBg({ src }: { src: string }) {
  return (
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
    />
  )
}

export default function App() {
  return (
    <div className="bg-bg text-cream font-mono">

      {/* Texture overlay */}
      <div
        className="fixed inset-0 z-50 pointer-events-none"
        style={{
          backgroundImage: 'url(/texture.png)',
          backgroundSize: 'cover',
          mixBlendMode: 'lighten',
          opacity: 0.6,
        }}
      />

      {/* ── SECTION 1: HERO ─────────────────────────────────────────────── */}
      <section className="relative w-full h-screen overflow-hidden rounded-b-[32px]">
        <VideoBg src={VIDEOS.hero} />
        <div className="relative z-10 h-full flex flex-col max-w-[1831px] mx-auto px-6 sm:px-10 lg:px-16">

          {/* Header */}
          <div className="flex items-center justify-between pt-8">
            <span className="font-grotesk text-[16px] uppercase text-cream tracking-wide">
              FIDmem
            </span>

            {/* Contact links — desktop */}
            <div className="hidden lg:flex items-center gap-6 liquid-glass rounded-[28px] px-[52px] py-[24px]">
              <a href="mailto:tassfiac29@gmail.com" className="font-grotesk text-[13px] uppercase text-cream hover:text-neon transition-colors flex items-center gap-2">
                <Mail size={14} /> tassfiac29@gmail.com
              </a>
              <span className="text-cream/20">|</span>
              <a href="https://github.com/Tasfia-17/FIDmem" target="_blank" rel="noreferrer" className="font-grotesk text-[13px] uppercase text-cream hover:text-neon transition-colors flex items-center gap-2">
                <Github size={14} /> github / FIDmem
              </a>
            </div>

            <div className="w-[80px]" />
          </div>

          {/* Hero content */}
          <div className="flex-1 flex items-center">
            <div className="relative lg:ml-32 max-w-[780px]">
              <h1 className="font-grotesk text-[40px] sm:text-[60px] md:text-[75px] lg:text-[90px] uppercase leading-[1.05] sm:leading-[1] text-cream">
                Agents that<br />
                remember<br />
                ( every )<br />
                interaction
              </h1>
              {/* Cursive accent */}
              <span
                className="absolute -right-4 top-8 font-condiment text-[24px] sm:text-[36px] md:text-[48px] text-neon -rotate-1 opacity-90 pointer-events-none"
                style={{ mixBlendMode: 'exclusion' }}
              >
                Fid memory
              </span>

              {/* Social icons — mobile */}
              <div className="flex gap-3 mt-8 lg:hidden">
                {SOCIAL_ICONS.map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="liquid-glass rounded-[1rem] w-14 h-14 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <Icon size={20} className="text-cream" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Social icons — desktop top-right */}
        <div className="hidden lg:flex absolute top-8 right-16 z-10">
          <SocialStack />
        </div>
      </section>

      {/* ── SECTION 2: ABOUT ────────────────────────────────────────────── */}
      <section className="relative w-full min-h-screen overflow-hidden">
        <VideoBg src={VIDEOS.about} />
        <div className="relative z-10 max-w-[1831px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24 flex flex-col gap-16">

          {/* Top row */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
            {/* Heading */}
            <div className="relative">
              <h2 className="font-grotesk text-[32px] sm:text-[48px] lg:text-[60px] uppercase leading-tight text-cream">
                Hello!<br />
                I'm fidmem
              </h2>
              <span
                className="absolute -bottom-4 right-0 font-condiment text-[36px] sm:text-[52px] lg:text-[68px] text-neon rotate-1 opacity-90 pointer-events-none"
                style={{ mixBlendMode: 'exclusion' }}
              >
                FIDmem
              </span>
            </div>

            {/* Description */}
            <p className="font-mono text-[14px] sm:text-[16px] uppercase text-cream max-w-[266px] leading-relaxed">
              A cross-agent memory layer keyed to Farcaster FIDs. Any agent writes. Any agent reads. You control who gets access.
            </p>
          </div>

          {/* Bottom row — decorative text */}
          <div className="flex justify-between">
            <p className="font-mono text-[14px] uppercase text-cream opacity-10 max-w-[266px] leading-relaxed">
              A cross-agent memory layer keyed to Farcaster FIDs. Any agent writes. Any agent reads. You control who gets access.
            </p>
            <p className="hidden lg:block font-mono text-[14px] uppercase text-cream opacity-10 max-w-[266px] leading-relaxed text-right">
              A cross-agent memory layer keyed to Farcaster FIDs. Any agent writes. Any agent reads. You control who gets access.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: NFT COLLECTION ───────────────────────────────────── */}
      <section className="bg-bg w-full py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1831px] mx-auto px-6 sm:px-10 lg:px-16">

          {/* Header row */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-12">
            {/* Heading */}
            <div>
              <h2 className="font-grotesk text-[32px] sm:text-[48px] lg:text-[60px] uppercase leading-tight text-cream">
                Collection of
              </h2>
              <div className="ml-12 sm:ml-24 lg:ml-32">
                <span className="font-condiment text-[32px] sm:text-[48px] lg:text-[60px] text-neon">Agent </span>
                <span className="font-grotesk text-[32px] sm:text-[48px] lg:text-[60px] uppercase text-cream">memories</span>
              </div>
            </div>

            {/* See all button */}
            <div className="flex flex-col items-start gap-2">
              <div className="flex items-end gap-3">
                <span className="font-grotesk text-[32px] sm:text-[48px] lg:text-[60px] uppercase text-cream leading-none">SEE</span>
                <div className="flex flex-col leading-tight">
                  <span className="font-grotesk text-[20px] sm:text-[28px] lg:text-[36px] uppercase text-cream">ALL</span>
                  <span className="font-grotesk text-[20px] sm:text-[28px] lg:text-[36px] uppercase text-cream">CREATORS</span>
                </div>
              </div>
              <div className="bg-neon h-[6px] sm:h-[8px] lg:h-[10px] w-full" />
            </div>
          </div>

          {/* NFT Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NFT_CARDS.map(({ video, score }, i) => (
              <div
                key={i}
                className="liquid-glass rounded-[32px] p-[18px] hover:bg-white/10 transition-colors"
              >
                {/* Square video */}
                <div className="relative w-full pb-[100%] rounded-[24px] overflow-hidden">
                  <video
                    src={video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                {/* Overlay bar */}
                <div className="liquid-glass rounded-[20px] px-5 py-4 mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-cream/70 uppercase tracking-wider">Rarity Score:</p>
                    <p className="text-[16px] text-cream font-mono">{score}</p>
                  </div>
                  <button className="w-12 h-12 rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-purple-500/50 hover:scale-110 transition-transform">
                    <ChevronRight size={20} className="text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: CTA ──────────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden">
        {/* Video at native aspect ratio */}
        <video
          src={VIDEOS.cta}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto block"
        />

        {/* Text overlay */}
        <div className="absolute inset-0 flex items-center justify-end lg:pr-[20%] lg:pl-[15%] px-8">
          <div className="relative text-right">
            {/* Cursive accent */}
            <span
              className="absolute -top-8 left-0 font-condiment text-[17px] sm:text-[32px] lg:text-[68px] text-neon opacity-90 pointer-events-none whitespace-nowrap"
              style={{ mixBlendMode: 'exclusion' }}
            >
              Go beyond
            </span>

            <h2 className="font-grotesk text-[16px] sm:text-[32px] lg:text-[60px] uppercase leading-tight text-cream">
              <span className="block mb-4 sm:mb-8 lg:mb-12">BUILD WITH US.</span>
              AGENTS THAT REMEMBER.<br />
              USERS WHO CONTROL.<br />
              MEMORY FOR FARCASTER.
            </h2>
          </div>
        </div>

        {/* Social icons — bottom left */}
        <div
          className="absolute left-[8%] bottom-[12%] sm:bottom-[16%] lg:bottom-[20%] z-10"
        >
          <div className="liquid-glass rounded-[0.5rem] sm:rounded-[1rem] lg:rounded-[1.25rem] overflow-hidden">
            {SOCIAL_ICONS.map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center justify-center hover:bg-white/10 transition-colors
                  w-[14vw] sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem]
                  h-[14vw] sm:h-[4rem] md:h-[3.5rem] lg:h-[5rem]
                  ${i < SOCIAL_ICONS.length - 1 ? 'border-b border-white/10' : ''}`}
              >
                <Icon size={20} className="text-cream" />
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
