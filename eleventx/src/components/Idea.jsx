
import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Section, H2 } from './ui'
import { imagine } from '../data'

const ease = [0.22, 1, 0.36, 1]

/* =========================================
   LIVE ANIMATION STYLES
========================================= */

const animationStyles = `
  @keyframes ideaGradient {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  @keyframes ideaCardPulse {
    0%, 16%, 100% {
      background-color: rgba(255,255,255,.75);
      border-color: rgba(99,52,245,.10);
      box-shadow: 0 3px 12px rgba(99,52,245,.03);
    }
    5%, 10% {
      background-color: #ffffff;
      border-color: rgba(99,52,245,.40);
      box-shadow: 0 6px 24px rgba(99,52,245,.14);
    }
  }

  @keyframes ideaIconPulse {
    0%, 16%, 100% {
      transform: scale(1);
    }
    6%, 10% {
      transform: scale(1.12);
    }
  }

  @keyframes ideaRing {
    0% {
      transform: scale(1);
      opacity: 0;
    }
    5% {
      opacity: .5;
    }
    15% {
      transform: scale(1.8);
      opacity: 0;
    }
    100% {
      transform: scale(1.8);
      opacity: 0;
    }
  }

  @keyframes ideaShimmer {
    0% {
      transform: translateX(-180%) skewX(-20deg);
      opacity: 0;
    }
    3% {
      opacity: 1;
    }
    15%, 100% {
      transform: translateX(550%) skewX(-20deg);
      opacity: 0;
    }
  }

  @keyframes ideaFlow {
    0% { top: 0; opacity: 0; }
    8% { opacity: 1; }
    92% { opacity: 1; }
    100% { top: calc(100% - 12px); opacity: 0; }
  }

  @keyframes ideaLineGradient {
    from { background-position: 0% 0%; }
    to { background-position: 0% 200%; }
  }

  @keyframes ideaFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }

  @keyframes ideaGlow {
    0%, 100% { opacity: .4; }
    50% { opacity: .85; }
  }

  .idea-gradient {
    background-size: 250% 250%;
    animation: ideaGradient 6s ease infinite;
  }

  .idea-live-card {
    animation: ideaCardPulse var(--cycle, 7s) ease infinite;
    animation-delay: var(--delay, 0s);
  }

  .idea-live-icon {
    animation: ideaIconPulse var(--cycle, 7s) ease infinite;
    animation-delay: var(--delay, 0s);
  }

  .idea-live-ring {
    animation: ideaRing var(--cycle, 7s) ease-out infinite;
    animation-delay: var(--delay, 0s);
  }

  .idea-live-shimmer {
    animation: ideaShimmer var(--cycle, 7s) ease-in-out infinite;
    animation-delay: var(--delay, 0s);
  }

  .idea-flow-dot {
    animation: ideaFlow var(--cycle, 7s) linear infinite;
  }

  .idea-flow-line {
    background-size: 100% 200%;
    animation: ideaLineGradient 3s linear infinite;
  }

  .idea-floating-card {
    animation: ideaFloat 6s ease-in-out infinite;
  }

  .idea-soft-glow {
    animation: ideaGlow 4s ease-in-out infinite;
  }

  @media (max-width: 640px) {
    .idea-floating-card {
      animation: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .idea-gradient,
    .idea-live-card,
    .idea-live-icon,
    .idea-live-ring,
    .idea-live-shimmer,
    .idea-flow-dot,
    .idea-flow-line,
    .idea-floating-card,
    .idea-soft-glow {
      animation: none !important;
    }

    .idea-flow-dot,
    .idea-live-ring,
    .idea-live-shimmer {
      display: none;
    }
  }
`

/* =========================================
   GRADIENT TEXT
========================================= */

function GradientText({ children, className = '' }) {
  return (
    <span
      className={`
        idea-gradient
        bg-gradient-to-r
        from-[#6334F5]
        via-[#E93679]
        to-[#FFB800]
        bg-clip-text
        text-transparent
        ${className}
      `}
    >
      {children}
    </span>
  )
}

/* =========================================
   HEADING
========================================= */

function Heading() {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={false}
      whileInView={reduced ? {} : { y: [8, 0] }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease }}
      className="min-w-0"
    >
      <H2>
        <span className="block text-[clamp(1.85rem,4vw,3.4rem)] font-extrabold leading-[1.15] tracking-[-0.035em]">
          What if you didn’t have to figure out{' '}

          <GradientText>
            your career alone?
          </GradientText>
        </span>
      </H2>
    </motion.div>
  )
}

/* =========================================
   PREMIUM LIVE ANIMATED CHECKLIST
========================================= */

function ImagineList() {
  const reduced = useReducedMotion()

  const items = Array.isArray(imagine) ? imagine : []

  const cycle = Math.max(items.length * 1.1, 6)

  return (
    <div
      className="relative mt-7 sm:mt-8"
      style={{ '--cycle': `${cycle}s` }}
    >

      {/* Animated connecting line */}

      {items.length > 1 && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            bottom-7
            left-[17px]
            top-7
            z-0
            w-[2px]
            -translate-x-1/2
            sm:left-[20px]
          "
        >

          {/* Base track */}

          <div className="absolute inset-0 rounded-full bg-[#6334F5]/15" />

          {/* Flowing gradient */}

          <div
            className="
              idea-flow-line
              absolute
              inset-0
              rounded-full
              bg-gradient-to-b
              from-[#6334F5]
              via-[#E93679]
              to-[#6334F5]
              opacity-70
            "
          />

          {/* Travelling light */}

          <span
            className="
              idea-flow-dot
              absolute
              left-1/2
              h-3
              w-3
              -translate-x-1/2
              rounded-full
              bg-[#E93679]
              shadow-[0_0_15px_4px_rgba(233,54,121,0.55)]
            "
          />

        </div>
      )}

      {/* Checklist items */}

      <ul className="relative space-y-3 sm:space-y-3.5">

        {items.map((text, index) => (
          <motion.li
            key={index}
            initial={false}
            whileInView={
              reduced ? {} : { x: [-8, 0] }
            }
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.5,
              delay: reduced ? 0 : Math.min(index * 0.08, 0.4),
              ease,
            }}
            className="
              group
              relative
              flex
              min-w-0
              items-center
              gap-3
              sm:gap-4
            "
            style={{
              '--delay': `${index * 1.1}s`,
            }}
          >

            {/* =========================
                ANIMATED CHECK ICON
            ========================= */}

            <div
              className="
                relative
                z-10
                flex
                h-[34px]
                w-[34px]
                shrink-0
                items-center
                justify-center
                sm:h-10
                sm:w-10
              "
            >

              {/* Outer pulse ring */}

              <span
                aria-hidden="true"
                className="
                  idea-live-ring
                  pointer-events-none
                  absolute
                  inset-1
                  rounded-full
                  bg-[#E93679]/40
                "
              />

              {/* Outer border */}

              <span
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  rounded-full
                  border
                  border-[#6334F5]/15
                  bg-white/80
                "
              />

              {/* Main gradient icon */}

              <div
                className="
                  idea-live-icon
                  relative
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-[#6334F5]
                  via-[#A83CCB]
                  to-[#E93679]
                  text-white
                  shadow-[0_4px_14px_rgba(99,52,245,0.3)]
                  sm:h-8
                  sm:w-8
                "
              >

                <motion.span
                  whileHover={
                    reduced ? {} : { rotate: 360 }
                  }
                  transition={{ duration: 0.5 }}
                  className="flex items-center justify-center"
                >
                  <Check
                    size={16}
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                </motion.span>

              </div>

            </div>

            {/* =========================
                LIVE ANIMATED TEXT CARD
            ========================= */}

            <div
              className="
                idea-live-card
                relative
                isolate
                flex
                min-h-[64px]
                min-w-0
                flex-1
                items-center
                overflow-hidden
                rounded-2xl
                border
                border-[#6334F5]/10
                bg-white/75
                px-3.5
                py-3.5
                backdrop-blur-sm
                transition-transform
                duration-300
                motion-safe:group-hover:-translate-y-1
                sm:min-h-[70px]
                sm:px-5
                sm:py-4
              "
            >

              {/* Sequential shimmer */}

              <span
                aria-hidden="true"
                className="
                  idea-live-shimmer
                  pointer-events-none
                  absolute
                  inset-y-0
                  left-0
                  -z-10
                  w-1/3
                  bg-gradient-to-r
                  from-transparent
                  via-[#6334F5]/10
                  to-transparent
                "
              />

              {/* Hover background */}

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  -z-10
                  bg-gradient-to-r
                  from-[#6334F5]/5
                  via-transparent
                  to-[#E93679]/5
                  opacity-0
                  transition-opacity
                  duration-300
                  group-hover:opacity-100
                "
              />

              {/* Animated left accent */}

              <span
                aria-hidden="true"
                className="
                  absolute
                  bottom-3
                  left-0
                  top-3
                  w-[3px]
                  origin-center
                  scale-y-0
                  rounded-r-full
                  bg-gradient-to-b
                  from-[#6334F5]
                  to-[#E93679]
                  transition-transform
                  duration-300
                  group-hover:scale-y-100
                "
              />

              {/* Original text */}

              <span
                className="
                  relative
                  min-w-0
                  break-words
                  text-[14px]
                  font-medium
                  leading-[1.65]
                  text-slate-700
                  transition-colors
                  duration-300
                  group-hover:text-[#6334F5]
                  sm:text-[15.5px]
                  lg:text-base
                "
              >
                {text}
              </span>

            </div>

          </motion.li>
        ))}

      </ul>

    </div>
  )
}

/* =========================================
   CLOSING CONTENT
========================================= */

function Closing() {
  const reduced = useReducedMotion()

  return (
    <div className="mt-8 sm:mt-10">

      <p className="text-[15px] font-semibold leading-[1.8] text-slate-800 sm:text-lg">
        And most importantly... have a community that understands
        what working in events actually feels like.
      </p>

      <div className="relative isolate mt-5 inline-block max-w-full pb-4">

        <span
          aria-hidden="true"
          className="
            idea-soft-glow
            pointer-events-none
            absolute
            inset-0
            -z-10
            rounded-full
            bg-gradient-to-r
            from-[#E93679]/20
            to-[#FFB800]/20
            blur-2xl
          "
        />

        <p
          className="
            idea-gradient
            bg-gradient-to-r
            from-[#E93679]
            via-[#FF8B65]
            to-[#FFB800]
            bg-clip-text
            font-display
            text-[clamp(1.8rem,4vw,3rem)]
            font-extrabold
            leading-tight
            tracking-tight
            text-transparent
          "
        >
          That’s EleventX.
        </p>

        <svg
          aria-hidden="true"
          viewBox="0 0 300 14"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-3 w-full"
        >
          <motion.path
            d="M3 10 Q150 -4 297 8"
            fill="none"
            stroke="#FFB800"
            strokeWidth="4"
            strokeLinecap="round"
            initial={false}
            whileInView={
              reduced
                ? { pathLength: 1 }
                : { pathLength: [0, 1] }
            }
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
          />
        </svg>

      </div>

    </div>
  )
}

/* =========================================
   WHAT IS ELEVENTX CARD
========================================= */

function WhatIsCard() {
  return (
    <div className="relative isolate min-w-0 self-center px-1 py-4 sm:px-3 sm:py-6">

      {/* Background glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="idea-soft-glow absolute right-0 top-0 h-40 w-40 rounded-full bg-[#FFB800]/30 blur-[60px]" />

        <div className="idea-soft-glow absolute bottom-0 left-0 h-40 w-40 rounded-full bg-[#6334F5]/25 blur-[60px]" />
      </div>

      {/* Decorative stacked cards */}

      <div
        aria-hidden="true"
        className="absolute inset-x-3 inset-y-5 -z-10 -rotate-2 rounded-[28px] bg-gradient-to-br from-[#FFE9A8] to-[#FFC2D6]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-3 inset-y-5 -z-10 rotate-2 rounded-[28px] bg-gradient-to-br from-[#D9CCFF] to-[#B9D8FF]"
      />

      {/* Main floating card */}

      <div className="idea-floating-card relative">

        <div
          className="
            idea-gradient
            rounded-[26px]
            bg-gradient-to-br
            from-[#6334F5]
            via-[#E93679]
            to-[#FFB800]
            p-[1.5px]
            shadow-[0_20px_65px_-25px_rgba(99,52,245,0.35)]
            sm:rounded-[32px]
          "
        >

          <div
            className="
              relative
              isolate
              overflow-hidden
              rounded-[24.5px]
              bg-white
              p-5
              sm:rounded-[30.5px]
              sm:p-8
              xl:p-10
            "
          >

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 -z-10 h-52 w-52 rounded-full bg-[#6334F5]/10 blur-3xl"
            />

            {/* Decorative accent */}

            <div
              aria-hidden="true"
              className="idea-gradient mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#6334F5] via-[#E93679] to-[#FFB800]"
            />

            <h3 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold leading-tight tracking-tight text-slate-900">

              What is{' '}

              <GradientText>
                EleventX?
              </GradientText>

            </h3>

            <p className="mt-5 text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              EleventX is a career-growth community for event
              professionals.
            </p>

            <div className="mt-4 space-y-4 text-[14px] leading-[1.85] text-slate-600 sm:text-base">

              <p>
                It is designed for people who don’t want to remain
                stuck at the same level for years.
              </p>

              <p>
                Whether you are building your first few years of
                experience or already have several years behind you,
                EleventX gives you a place to learn, ask, connect and grow.
              </p>

              <p>
                Think of it as your career-growth room. A place where
                you can step away from the daily rush and ask:
              </p>

            </div>

            {/* Highlighted question */}

            <div
              className="
                relative
                isolate
                mt-6
                overflow-hidden
                rounded-2xl
                border
                border-[#FFB800]/20
                bg-gradient-to-br
                from-[#FFF7E4]
                via-[#FFFAF5]
                to-[#FFF0F5]
                py-5
                pl-5
                pr-4
                sm:mt-8
                sm:p-6
              "
            >

              <span
                aria-hidden="true"
                className="idea-flow-line absolute inset-y-3 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#6334F5] via-[#E93679] to-[#6334F5]"
              />

              <p className="relative font-display text-[17px] font-bold leading-relaxed text-slate-900 sm:text-xl">

                “What should I be doing differently to{' '}

                <span className="rounded-sm bg-[#FFB800]/25">
                  grow from here?
                </span>

                ”

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

/* =========================================
   MAIN IDEA SECTION
========================================= */

export default function Idea() {
  return (
    <Section tone="mist">

      <style>{animationStyles}</style>

      <div
        className="
          relative
          isolate
          w-full
          min-w-0
          overflow-hidden
          py-4
          sm:py-8
          lg:py-12
        "
      >

        {/* Decorative background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >

          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(rgba(99,52,245,0.18) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              maskImage:
                'radial-gradient(ellipse at center, black 15%, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(ellipse at center, black 15%, transparent 75%)',
            }}
          />

          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#6334F5]/5 blur-3xl" />

          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#E93679]/5 blur-3xl" />

        </div>

        {/* Responsive grid */}

        <div
          className="
            grid
            min-w-0
            grid-cols-1
            items-center
            gap-10
            sm:gap-12
            lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]
            lg:gap-12
            xl:gap-20
          "
        >

          {/* Left content */}

          <div className="min-w-0">

            <Heading />

            <p className="mt-5 text-[15px] font-medium leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">
              Imagine having a space where you could:
            </p>

            <ImagineList />

            <Closing />

          </div>

          {/* Right content */}

          <WhatIsCard />

        </div>

      </div>

    </Section>
  )
}
