import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import Header from "../shared/components/header/header.jsx";
import { Clouds } from "../shared/components/SkyScene.jsx";
import {
  CampaignCard,
  HeroCalendar,
  ShareCard,
  ViewsCard,
} from "../features/landing/landingScenes.jsx";

const platforms = [
  ["bi-instagram", "Instagram"],
  ["bi-youtube", "YouTube"],
  ["bi-linkedin", "LinkedIn"],
  ["bi-twitter-x", "X"],
  ["bi-pinterest", "Pinterest"],
  ["bi-facebook", "Facebook"],
];

const extras = [
  {
    title: "Export to PNG or PDF",
    text: "Download a clean snapshot of any calendar for a deck, a client, or the wall.",
  },
  {
    title: "Edit while offline",
    text: "Changes are kept in your browser and sync once you're connected again.",
  },
  {
    title: "One calendar per client",
    text: "Keep every brand or campaign separate, then see them together in the overview.",
  },
];

const socials = [
  { label: "GitHub", icon: "bi-github", url: "https://github.com/bhrdwjuddhv" },
  { label: "LinkedIn", icon: "bi-linkedin", url: "https://www.linkedin.com/in/bhrdwjuddhv/" },
  { label: "X / Twitter", icon: "bi-twitter-x", url: "https://x.com/uddhavbhard" },
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const skyButton =
    "inline-flex items-center justify-center rounded-lg bg-[#0B0B0F] px-6 py-3.5 font-medium text-white transition-colors hover:bg-black dark:bg-white dark:text-[#0B0B0F] dark:hover:bg-white/90";

export default function LandingPage() {
  const signedIn = useSelector((state) => state.auth.status);
  const start = signedIn ? "/dashboard" : "/signup";

  /* Pointer position across the hero, 0 to 1. Drives the window tilt and the grass drift. */
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const reduce = useReducedMotion();
  const drift = useSpring(
      useTransform(pointerX, [0, 1], reduce ? [0, 0] : [14, -14]),
      { stiffness: 50, damping: 20 }
  );

  /* Arriving from another route with /#features: the browser can't scroll to it by itself. */
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
      <div className="overflow-hidden bg-canvas text-fg">

        {/* HERO */}

        <header
            onPointerMove={(e) => {
              pointerX.set(e.clientX / window.innerWidth);
              pointerY.set(e.clientY / window.innerHeight);
            }}
            className="relative h-[960px] overflow-hidden bg-linear-to-b from-sky from-40% to-sky-low text-white md:h-[1080px]"
        >
          <Clouds>
            <img src="/cloud-2.webp" alt="" className="cloud left-[14%] top-[390px] hidden w-56 -scale-x-100 opacity-80 [--sway:16px] [animation-duration:32s] lg:block" />
          </Clouds>
          <Header />

          <div className="relative z-10 mx-auto max-w-4xl px-6 pt-12 text-center md:pt-16">
            <motion.h1
                {...rise()}
                className="font-serif text-[clamp(2.9rem,7vw,5.25rem)] font-light leading-none tracking-[-0.045em] text-balance"
            >
              Turn content chaos into visual clarity
            </motion.h1>
            <motion.p {...rise(0.08)} className="mx-auto mt-6 max-w-xl text-lg leading-7 text-white/85 text-pretty">
              Plan, schedule and share every campaign from one calendar.
              Made for creators, startups and agencies.
            </motion.p>
            <motion.div {...rise(0.16)} className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <Link to={start} className={skyButton}>
                {signedIn ? "Open my calendars" : "Start planning"}
              </Link>
              <a href="#features" className="py-2 font-medium underline-offset-4 hover:underline">
                See how it works
              </a>
            </motion.div>
          </div>

          <motion.div
              {...rise(0.25)}
              id="product"
              className="relative mx-auto mt-14 max-w-6xl scroll-mt-6 px-5 md:px-8"
          >
            <HeroCalendar pointerX={pointerX} pointerY={pointerY} />
          </motion.div>

          <motion.div
              aria-hidden
              style={{ x: drift }}
              className="hills pointer-events-none absolute -inset-x-5 bottom-0 z-10 h-[420px] md:h-[520px]"
          />

          <div className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-black/60 to-transparent px-6 pb-9 pt-24">
            <ul
                aria-label="Platforms you can plan for"
                className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-3 text-lg font-medium md:justify-between md:text-xl"
            >
              {platforms.map(([icon, name]) => (
                  <li key={name} className="flex items-center gap-2.5">
                    <i className={`bi ${icon}`} />
                    {name}
                  </li>
              ))}
            </ul>
          </div>
        </header>

        {/* FEATURES */}

        <main className="mx-auto max-w-7xl px-5 md:px-8">
          <section id="features" className="scroll-mt-4 pt-24 md:pt-32">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-xl font-serif text-5xl font-light leading-none tracking-[-0.04em] text-balance md:text-6xl">
                Everything you need to plan ahead
              </h2>
              <p className="max-w-md text-lg leading-7 text-fg/70">
                Drop posts onto days, move them when plans change,
                and keep everyone looking at the same calendar.
              </p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-5">
              <ShareCard />
              <ViewsCard />
              <CampaignCard />
            </div>

            <dl className="mt-16 grid gap-10 md:grid-cols-3">
              {extras.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="text-lg font-medium">{title}</dt>
                    <dd className="mt-2 max-w-sm leading-7 text-fg/70">{text}</dd>
                  </div>
              ))}
            </dl>
          </section>

          {/* CONTACT */}

          <section className="flex flex-col gap-8 py-24 md:flex-row md:items-center md:justify-between md:py-32">
            <div>
              <h2 className="font-serif text-4xl font-light tracking-[-0.03em]">Questions or ideas?</h2>
              <p className="mt-3 text-lg text-fg/70">Send a note, or find me on any of these.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              {socials.map((link) => (
                  <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 py-2 text-fg/75 transition-colors hover:text-fg"
                  >
                    <i className={`bi ${link.icon}`} />
                    {link.label}
                  </a>
              ))}
              <a
                  href="https://www.candiq.app/feedback/e3mpAgO7"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-fg px-6 py-3 font-medium text-canvas transition-colors hover:bg-fg/85"
              >
                Leave feedback
              </a>
            </div>
          </section>
        </main>

        {/* CLOSING CTA */}

        <section className="relative isolate overflow-hidden bg-linear-to-b from-sky to-sky-low px-6 pb-80 pt-24 text-center text-white md:pb-96">
          <div className="hills absolute inset-x-0 bottom-0 -z-10 h-[360px] md:h-[440px]" aria-hidden />
          <h2 className="mx-auto max-w-2xl font-serif text-5xl font-light leading-none tracking-[-0.04em] text-balance md:text-6xl">
            Ready to take control of your content?
          </h2>
          <Link to={start} className={`${skyButton} mt-9`}>
            {signedIn ? "Open my calendars" : "Start free"}
          </Link>
        </section>
      </div>
  );
}
