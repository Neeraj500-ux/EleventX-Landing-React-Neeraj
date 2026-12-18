import { motion, useReducedMotion } from 'framer-motion'
import { Section, H2, Reveal } from './ui'
import { feelings, growthQuestions } from '../data'

const ease = [0.22, 1, 0.36, 1]

export default function Problem() {
  const reduced = useReducedMotion()

  return (
    <Section id="problem">
      <div className="relative isolate">

        {/* Animation Styles */}
        <style>{`
          @keyframes problem-gradient {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes problem-shine {
            0% {
              transform: translateX(-150%) skewX(-20deg);
            }
            45%, 100% {
              transform: translateX(350%) skewX(-20deg);
            }
          }

          @keyframes problem-glow {
            0%, 100% {
              border-color: rgba(99, 52, 245, 0.08);
              box-shadow: 0 5px 20px rgba(99, 52, 245, 0.03);
            }
            50% {
              border-color: rgba(99, 52, 245, 0.35);
              box-shadow: 0 8px 25px rgba(99, 52, 245, 0.12);
            }
          }

          .problem-gradient {
            background-size: 250% 250%;
            animation: problem-gradient 6s ease infinite;
          }

          .problem-shine {
            animation: problem-shine 7s ease-in-out infinite;
          }

          .problem-glow {
            animation: problem-glow 5s ease-in-out infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .problem-gradient,
            .problem-shine,
            .problem-glow {
              animation: none !important;
            }
          }
        `}</style>

        {/* ================= INTRODUCTION ================= */}

        <Reveal className="mx-auto max-w-4xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-violet-700 sm:text-xs">

            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full rounded-full bg-violet-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-violet-600" />
            </span>

            The Career Reality

          </div>

          <H2 className="relative left-1/2 mt-5 w-screen max-w-none -translate-x-1/2 !leading-[1.15] !tracking-[-0.06em] sm:static sm:w-auto sm:translate-x-0 sm:!tracking-[-0.045em]">
            <span className="block min-[390px]:whitespace-nowrap sm:whitespace-normal">
              You entered the event industry to
            </span>
            <span className="problem-gradient mt-1 block bg-gradient-to-r from-[#6334F5] via-[#D51B91] to-[#D97706] bg-clip-text text-transparent min-[390px]:whitespace-nowrap sm:whitespace-normal">
              build a career. Not just to stay busy.
            </span>
          </H2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-[1.85] text-ink/70 sm:mt-7 sm:text-lg">

            You attend meetings. You coordinate vendors.
            You handle clients. You solve last-minute
            problems. You stay late. You manage pressure.
            You make things happen.

          </p>

        </Reveal>

        {/* ================= QUESTION CARD ================= */}

        <Reveal className="mx-auto mt-8 max-w-4xl sm:mt-12">

          <div className="relative isolate overflow-hidden rounded-[24px] border border-violet-100 bg-gradient-to-br from-white via-[#F7F3FF] to-[#FFF1F5] px-5 py-8 text-center shadow-[0_15px_50px_-25px_rgba(99,52,245,.25)] sm:rounded-[32px] sm:px-10 sm:py-12">

            {/* Continuous Moving Background */}

            <motion.div
              aria-hidden="true"
              animate={
                reduced
                  ? undefined
                  : {
                      x: [0, -80, 0],
                      y: [0, 40, 0],
                      scale: [1, 1.2, 1],
                    }
              }
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-pink-300/30 blur-[65px]"
            />

            <motion.div
              aria-hidden="true"
              animate={
                reduced
                  ? undefined
                  : {
                      x: [0, 60, 0],
                      scale: [1, 1.15, 1],
                    }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-56 w-56 rounded-full bg-violet-300/30 blur-[65px]"
            />

            <p className="relative mx-auto max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">

              And yet, somewhere along the way,
              you may have started asking yourself:

            </p>

            <motion.div
              animate={
                reduced
                  ? undefined
                  : { y: [0, -3, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative mt-4 inline-block pb-4 sm:mt-5"
            >

              <p className="font-display text-[clamp(1.65rem,6vw,3.5rem)] font-extrabold leading-tight tracking-tight text-ink">

                “Am I actually{' '}

                <span className="problem-gradient bg-gradient-to-r from-[#6334F5] via-[#E93679] to-[#6334F5] bg-clip-text text-transparent">
                  growing?
                </span>

                ”

              </p>

              {/* Live Animated Underline */}

              <svg
                viewBox="0 0 300 15"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute bottom-0 right-[5%] h-3 w-[45%]"
              >

                <motion.path
                  d="M3 12 Q150 -5 297 9"
                  fill="none"
                  stroke="#FFB800"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: reduced ? 1 : 0 }}
                  animate={
                    reduced
                      ? { pathLength: 1 }
                      : {
                          pathLength: [0, 1, 1, 0],
                          opacity: [0.4, 1, 1, 0.4],
                        }
                  }
                  transition={{
                    duration: reduced ? 0 : 5,
                    times: [0, 0.3, 0.8, 1],
                    repeat: reduced ? 0 : Infinity,
                    ease: 'easeInOut',
                  }}
                />

              </svg>

            </motion.div>

          </div>

        </Reveal>

        {/* ================= FEELINGS SECTION ================= */}

        <div className="mt-12 sm:mt-20">

          <Reveal className="text-center">

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">
              Does this sound familiar?
            </p>

            <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Maybe you feel...
            </h3>

          </Reveal>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">

            {feelings.map((f, index) => (

              <motion.li
                key={f}
                initial={
                  reduced
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: reduced ? 0 : (index % 3) * 0.1,
                  ease,
                }}
                whileHover={
                  reduced ? undefined : { y: -5 }
                }
                style={{
                  animationDelay: `${index * 0.7}s`,
                }}
                className="problem-glow group relative flex min-h-[82px] items-center gap-4 overflow-hidden rounded-2xl border bg-white p-4 sm:min-h-[115px] sm:p-6"
              >

                {/* Live Moving Shine */}

                <span
                  aria-hidden="true"
                  style={{
                    animationDelay: `${index * 0.8}s`,
                  }}
                  className="problem-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-violet-100/40 to-transparent"
                />

                {/* Animated Accent Line */}

                <motion.span
                  aria-hidden="true"
                  animate={
                    reduced
                      ? undefined
                      : {
                          scaleY: [0.5, 1, 0.5],
                          opacity: [0.5, 1, 0.5],
                        }
                  }
                  transition={{
                    duration: 3,
                    delay: index * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#6334F5] to-[#E93679]"
                />

                <span
                  aria-hidden="true"
                  className="relative shrink-0 font-display text-2xl font-extrabold tracking-tight text-violet-300 transition-colors duration-300 group-hover:text-violet-600 sm:text-3xl"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <p className="relative text-sm font-semibold leading-relaxed text-ink/85 sm:text-[15px]">
                  {f}
                </p>

              </motion.li>

            ))}

          </ul>

        </div>

        {/* ================= REALITY SECTION ================= */}

        <Reveal className="mt-12 sm:mt-20">

          <div className="relative isolate overflow-hidden rounded-[26px] bg-[#140A3C] px-5 py-9 text-white shadow-[0_25px_70px_-30px_rgba(20,10,60,.5)] sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-16 lg:py-16">

            {/* Live Aurora Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >

              <motion.div
                animate={
                  reduced
                    ? undefined
                    : {
                        x: [0, -100, 0],
                        y: [0, 50, 0],
                        scale: [1, 1.2, 1],
                      }
                }
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#6334F5]/50 blur-[100px]"
              />

              <motion.div
                animate={
                  reduced
                    ? undefined
                    : {
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                      }
                }
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#E93679]/30 blur-[100px]"
              />

              <motion.div
                animate={
                  reduced
                    ? undefined
                    : { opacity: [0.15, 0.3, 0.15] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#FFB800] opacity-20 blur-[100px]"
              />

              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />

            </div>

            {/* Animated Top Border */}

            <div
              aria-hidden="true"
              className="problem-gradient absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#6334F5] via-[#FFB800] to-[#E93679]"
            />

            <div className="relative mx-auto max-w-4xl text-center">

              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80 sm:text-xs">
                The Uncomfortable Truth
              </span>

              <h3 className="mt-5 font-display text-[clamp(1.65rem,5vw,3.2rem)] font-extrabold leading-[1.2] tracking-tight">

                Working more does not
                automatically mean

                <span className="problem-gradient mt-1 block bg-gradient-to-r from-[#FFB800] via-[#FFD78A] to-[#FF9E8F] bg-clip-text text-transparent">
                  growing more.
                </span>

              </h3>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-[1.8] text-white/70 sm:mt-6 sm:text-lg">

                The event industry rewards people who
                can do the work. But long-term career
                growth also requires you to know:

              </p>

              {/* Growth Questions */}

              <ul className="mx-auto mt-7 grid max-w-3xl grid-cols-1 gap-2.5 sm:mt-9 sm:grid-cols-2 sm:gap-3">

                {growthQuestions.map((q, index) => (

                  <motion.li
                    key={q}
                    initial={
                      reduced
                        ? false
                        : { opacity: 0, y: 12 }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: reduced ? 0 : (index % 4) * 0.1,
                      ease,
                    }}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3.5 text-left text-sm font-medium leading-relaxed text-white/90 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.12] sm:px-5 sm:py-4 sm:text-base"
                  >

                    <motion.span
                      aria-hidden="true"
                      animate={
                        reduced
                          ? undefined
                          : {
                              scale: [1, 1.4, 1],
                              opacity: [0.6, 1, 0.6],
                            }
                      }
                      transition={{
                        duration: 2.5,
                        delay: index * 0.35,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="h-2 w-2 shrink-0 rounded-full bg-[#FFB800] shadow-[0_0_12px_rgba(255,184,0,.6)]"
                    />

                    {q}

                  </motion.li>

                ))}

              </ul>

              {/* Bottom Statement */}

              <div className="mt-8 border-t border-white/10 pt-7 sm:mt-10 sm:pt-9">

                <p className="font-display text-xl font-bold tracking-tight sm:text-3xl">

                  That’s where{' '}

                  <span className="problem-gradient bg-gradient-to-r from-[#FFB800] via-[#FF8B65] to-[#FFB800] bg-clip-text text-transparent">
                    EleventX
                  </span>

                  {' '}comes in.

                </p>

              </div>

            </div>

          </div>

        </Reveal>

      </div>
    </Section>
  )
}