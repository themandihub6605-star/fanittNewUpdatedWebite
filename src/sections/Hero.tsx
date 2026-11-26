// File: src/sections/Hero.tsx  (fanitt-website)
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { Megaphone, ShieldCheck } from 'lucide-react';
import { HERO_VIDEO, SCREENS, SCROLLS } from '@/config/site';
import { Phone } from '@/components/Phone';
import { DownloadButtons } from '@/components/PlayButton';
import { CALM, EASE, Magnetic } from '@/components/motion';
import { HeroBackdrop } from './HeroBackdrop';

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Gentle tilt that follows the pointer (desktop only).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-7, 7]);
  const rotX = useTransform(sy, [-1, 1], [6, -6]);
  const shiftX = useTransform(sx, [-1, 1], [-16, 16]);

  // As you scroll away: phones spread and sink a little, text drifts up.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const phonesY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const phonesScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const sideSpread = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const sideSpreadNeg = useTransform(sideSpread, (v) => -v);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // One light for all three phones: it follows the pointer (or, on phones,
  // drifts as you scroll). Each phone sees it from its own angle.
  const glareX = useTransform(sx, [-1, 1], [5, 95]);
  const glareY = useTransform(sy, [-1, 1], [5, 75]);
  const glareLeftX = useTransform(glareX, (v) => Math.min(100, v + 18));
  const glareRightX = useTransform(glareX, (v) => Math.max(0, v - 18));
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    // Phones: no scroll-linked tilt/glare (it re-paints three phones on every scroll frame).
    if (CALM || window.matchMedia('(pointer: fine)').matches) return;
    mx.set(v * 4 - 1);
    my.set(v * 2 - 0.6);
  });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my]);

  const words = ['Where', 'creators,', 'brands', 'and', 'fans', 'meet.'];

  return (
    <section ref={ref} className="relative overflow-hidden pb-12 pt-[76px] sm:pb-20 sm:pt-24 lg:pb-16">
      {/* soft page light + dot grid */}
      <div className="pointer-events-none absolute -left-40 top-[60%] h-96 w-96 rounded-full bg-rose/10 blur-[110px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-b from-transparent to-paper" />

      {/* Video hero */}
      <div className="page relative z-[2]">
        <div className="relative isolate flex min-h-[clamp(520px,74svh,760px)] flex-col justify-end overflow-hidden sm:min-h-[clamp(600px,78svh,820px)] lg:min-h-[clamp(640px,84svh,860px)] lg:justify-center rounded-[26px] bg-gradient-to-br from-ink via-night to-ink sm:rounded-[34px]">
          <HeroVideo />
          <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/45 to-night/15" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-night/70 via-night/25 to-transparent lg:block" />

          <motion.div
            style={CALM ? undefined : { y: textY, opacity: textOpacity }}
            className="relative z-10 px-6 pb-8 pt-32 sm:p-12 sm:pt-40 lg:w-[56%] lg:p-16"
          >
            <h1 className="max-w-[15ch] text-[42px] font-extrabold leading-[0.98] text-white sm:text-[64px] lg:text-[64px] xl:text-[76px]">
              {words.map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={CALM ? false : { y: '105%', rotate: 6 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ delay: 0.08 + i * 0.07, duration: 0.85, ease: EASE }}
                  >
                    {w}&nbsp;
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={CALM ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: CALM ? 0.1 : 0.55, duration: 0.6, ease: EASE }}
              className="mt-4 max-w-[34rem] text-[15.5px] leading-relaxed text-white/85 sm:mt-6 sm:text-[19px]"
            >
              Fanitt is one app for India&apos;s creator economy. Creators earn from brand campaigns and their own store, brands hire
              them with payments held safely in escrow, and fans get closer to the people they follow.
            </motion.p>

            <motion.div
              initial={CALM ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: CALM ? 0.15 : 0.7, duration: 0.7, ease: EASE }}
              className="mt-6 sm:mt-9"
            >
              <DownloadButtons tone="light" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 sm:flex"
            >
              <Magnetic strength={0.2}>
                <a href="#how-it-works" className="group inline-flex items-center gap-2 text-[15px] font-bold text-white">
                  <span className="relative">
                    See how it works
                    <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-flame transition-transform duration-500 group-hover:scale-x-100" />
                  </span>
                </a>
              </Magnetic>
              <span className="text-[14px] font-medium text-white/70">Free to download</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Phones */}
        <motion.div
          style={CALM ? undefined : { y: phonesY, scale: phonesScale }}
          className="relative z-20 mx-auto mt-8 h-[400px] w-full max-w-[600px] [perspective:1400px] sm:mt-14 sm:h-[560px] lg:absolute lg:right-[4%] lg:top-[calc(50%-262px)] lg:mt-0 lg:h-[540px] lg:w-[42%] lg:max-w-[520px]"
        >
          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: EASE }} className="absolute inset-0">
            <HeroBackdrop />
          </motion.div>

          <motion.div
            style={CALM ? undefined : { rotateX: rotX, rotateY: rotY, x: shiftX }}
            className="relative h-full w-full [transform-style:preserve-3d]"
          >
            <motion.div style={CALM ? undefined : { x: sideSpreadNeg }} className="absolute inset-0">
              <motion.div
                initial={{ rotate: 0, x: '-50%', y: 30, opacity: 0 }}
                animate={{ rotate: -10, x: '-112%', y: 46, opacity: 1 }}
                transition={{ delay: 0.35, duration: 1.1, ease: EASE }}
                whileHover={{ y: 30, rotate: -12, transition: { duration: 0.4 } }}
                className="pointer-events-auto absolute left-1/2 top-4 w-[40%] max-w-[236px]"
              >
                <Phone src={SCREENS.campaigns} alt="Campaigns in the Fanitt app" priority glare={CALM ? undefined : { x: glareLeftX, y: glareY }} />
              </motion.div>
            </motion.div>
            <motion.div style={CALM ? undefined : { x: sideSpread }} className="absolute inset-0">
              <motion.div
                initial={{ rotate: 0, x: '-50%', y: 30, opacity: 0 }}
                animate={{ rotate: 10, x: '12%', y: 46, opacity: 1 }}
                transition={{ delay: 0.35, duration: 1.1, ease: EASE }}
                whileHover={{ y: 30, rotate: 12, transition: { duration: 0.4 } }}
                className="absolute left-1/2 top-4 w-[40%] max-w-[236px]"
              >
                <Phone src={SCREENS.communities} alt="Communities in the Fanitt app" priority glare={CALM ? undefined : { x: glareRightX, y: glareY }} />
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ x: '-50%', y: 60, opacity: 0, scale: 0.94 }}
              animate={{ x: '-50%', y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1, ease: EASE }}
              whileHover={{ y: -12, scale: 1.02, transition: { duration: 0.4 } }}
              className="absolute left-1/2 top-0 z-10 w-[46%] max-w-[272px]"
            >
              <Phone src={SCREENS.home} scroll={SCROLLS.home} alt="The Fanitt home screen" priority glare={CALM ? undefined : { x: glareX, y: glareY }} />
            </motion.div>

            {/* floating labels */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: -30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 16 }}
              className="absolute left-0 top-[16%] z-20 hidden sm:left-[2%] sm:block"
            >
              <div className="flex animate-floaty items-center gap-2.5 rounded-2xl border border-white/70 bg-white/90 py-2.5 pl-2.5 pr-4 shadow-[0_18px_40px_-16px_rgba(14,22,48,0.4)] backdrop-blur">
                <span className="flame-bg flex h-9 w-9 items-center justify-center rounded-xl text-white">
                  <Megaphone size={17} />
                </span>
                <span className="text-[13px] font-bold leading-tight">
                  Brand campaigns
                  <span className="block text-[11.5px] font-medium text-ink-mute">Apply and get paid safely</span>
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.35, type: 'spring', stiffness: 220, damping: 16 }}
              className="absolute right-0 top-[6%] z-20 sm:right-[4%]"
            >
              <div className="flex animate-floaty items-center gap-2 rounded-full bg-ink py-2 pl-3 pr-4 text-white shadow-[0_18px_40px_-16px_rgba(14,22,48,0.6)] [animation-delay:1.5s]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 animate-pulseRing rounded-full bg-rose" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-rose" />
                </span>
                <span className="text-[12.5px] font-bold">Live now</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1.5, type: 'spring', stiffness: 220, damping: 16 }}
              className="absolute bottom-[10%] right-0 z-20 sm:right-[2%]"
            >
              <div className="flex animate-floaty items-center gap-2.5 rounded-2xl border border-white/70 bg-white/90 py-2.5 pl-2.5 pr-4 shadow-[0_18px_40px_-16px_rgba(14,22,48,0.4)] backdrop-blur [animation-delay:3s]">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <ShieldCheck size={17} />
                </span>
                <span className="text-[13px] font-bold leading-tight">
                  Escrow protected
                  <span className="block text-[11.5px] font-medium text-ink-mute">Paid when work is approved</span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Background video. Poster shows first; the video only loads when it can play
 * smoothly (skipped on Data Saver / reduced motion). If the video fails, the poster
 * (or the dark gradient behind it) stays — the hero never breaks.
 */
function HeroVideo() {
  const [play, setPlay] = useState(false);
  const [failed, setFailed] = useState(false);
  const [posterOk, setPosterOk] = useState(true);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
    const slow = nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!slow && !still) setPlay(true);
  }, []);

  return (
    <>
      {posterOk && (
        <img
          src={HERO_VIDEO.poster}
          alt=""
          aria-hidden
          fetchPriority="high"
          onError={() => setPosterOk(false)}
          className="absolute inset-0 -z-0 h-full w-full object-cover"
        />
      )}
      {play && !failed && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO.src}
          poster={posterOk ? HERO_VIDEO.poster : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onError={() => setFailed(true)}
        />
      )}
    </>
  );
}
