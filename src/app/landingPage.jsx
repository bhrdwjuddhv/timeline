import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

import Header from "../shared/components/header/header.jsx";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const features = [
  {
    icon: "bi-share",
    title: "One-click sharing",
    description:
        "Share read-only calendar links instantly with teammates, clients, or collaborators.",
  },
  {
    icon: "bi-cloud-check",
    title: "Cloud synced",
    description:
        "Powered by Appwrite for secure realtime sync across devices.",
  },
  {
    icon: "bi-lightning-charge",
    title: "Focused workflow",
    description:
        "Month, week, and day views with drag-and-drop scheduling that stays out of your way.",
  },
  {
    icon: "bi-file-earmark-image",
    title: "Export anywhere",
    description:
        "Download clean PNG or PDF calendar snapshots in seconds.",
  },
  {
    icon: "bi-calendar3",
    title: "Multi-workspace",
    description:
        "Create unlimited calendars for campaigns, launches, content, or teams.",
  },
  {
    icon: "bi-phone",
    title: "Responsive experience",
    description:
        "Optimized for desktop, tablets, and mobile planning workflows.",
  },
];

const socials = [
  { label: "GitHub", icon: "bi-github", url: "https://github.com/bhrdwjuddhv" },
  { label: "LinkedIn", icon: "bi-linkedin", url: "https://www.linkedin.com/in/bhrdwjuddhv/" },
  { label: "X / Twitter", icon: "bi-twitter-x", url: "https://x.com/uddhavbhard" },
];

// Mock data for the hero dashboard preview.
const mockTasks = {
  2: ["Reel teaser"],
  6: ["Launch post", "Story poll"],
  9: ["Newsletter"],
  13: ["Campaign live"],
  16: ["UGC recap"],
  20: ["Blog draft"],
  23: ["Podcast clip", "Carousel"],
  27: ["Q2 report"],
};

const syncLog = [
  ["09:41:02", "calendar.sync", "ok"],
  ["09:41:07", "task.create", "Launch post"],
  ["09:42:15", "share.link", "read-only"],
  ["09:43:30", "export.pdf", "1 page"],
];

function Eyebrow({ children }) {
  return (
      <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {children}
      </div>
  );
}

function PrimaryButton({ children, ...props }) {
  return (
      <button
          {...props}
          className="
            group
            inline-flex
            items-center
            gap-2
            px-6
            py-3
            rounded-xl
            font-medium
            bg-fg
            text-canvas
            hover:bg-fg/85
            hover:scale-[1.02]
            active:scale-[0.98]
            transition-all
            cursor-pointer
          "
      >
        {children}
        <i className="bi bi-arrow-right text-sm transition-transform group-hover:translate-x-0.5" />
      </button>
  );
}

function DashboardMockup() {
  return (
      <div
          className="
            relative
            rounded-2xl
            border
            border-fg/10
            bg-surface/80
            backdrop-blur-xl
            shadow-2xl
            shadow-black/10
            dark:shadow-black/40
            overflow-hidden
            text-left
          "
      >

        {/* WINDOW BAR */}
        <div className="flex items-center justify-between px-4 h-11 border-b border-fg/[0.08]">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
          </div>
          <div className="hidden sm:block font-mono text-[11px] text-fg/40">
            timeline.app/workspace/marketing-q2
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-accent">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            synced
          </div>
        </div>

        <div className="flex">

          {/* SIDEBAR */}
          <aside className="hidden md:flex flex-col w-48 shrink-0 border-r border-fg/[0.08] p-3 gap-1">
            <div className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/35">
              Workspaces
            </div>
            {[
              ["bi-megaphone", "Marketing Q2", true],
              ["bi-instagram", "Instagram"],
              ["bi-youtube", "YouTube"],
              ["bi-rocket-takeoff", "Product launch"],
            ].map(([icon, name, active]) => (
                <div
                    key={name}
                    className={`
                      relative flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs
                      ${active ? "bg-fg/[0.06] text-fg" : "text-fg/50"}
                    `}
                >
                  {active && <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-accent" />}
                  <i className={`bi ${icon}`} />
                  {name}
                </div>
            ))}

            <div className="mt-auto rounded-lg border border-fg/[0.08] p-2.5">
              <div className="font-mono text-[10px] text-fg/40">storage</div>
              <div className="mt-2 h-1 rounded-full bg-fg/10">
                <div className="h-full w-2/5 rounded-full bg-accent" />
              </div>
            </div>
          </aside>

          {/* CALENDAR */}
          <div className="flex-1 min-w-0 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm font-medium">May 2026</div>
                <div className="font-mono text-[10px] text-fg/40">14 scheduled · 3 channels</div>
              </div>
              <div className="flex rounded-lg border border-fg/10 p-0.5 text-[11px]">
                {["Month", "Week", "Day"].map((v, i) => (
                    <span
                        key={v}
                        className={`px-2.5 py-1 rounded-md ${i === 0 ? "bg-fg/10 text-fg" : "text-fg/45"}`}
                    >
                      {v}
                    </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                  <div key={d} className="pb-1 font-mono text-[10px] text-fg/35">{d}</div>
              ))}
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - 2;
                const inMonth = day >= 1 && day <= 31;
                const today = day === 13;
                return (
                    <div
                        key={i}
                        className={`
                          h-14 sm:h-16 rounded-md border p-1 overflow-hidden
                          ${today ? "border-accent/50 bg-accent/[0.06]" : "border-fg/[0.06] bg-fg/[0.02]"}
                          ${inMonth ? "" : "opacity-30"}
                        `}
                    >
                      <div className={`text-[10px] ${today ? "text-accent" : "text-fg/40"}`}>
                        {inMonth ? day : ""}
                      </div>
                      {(mockTasks[day] || []).map((t) => (
                          <div
                              key={t}
                              className="mt-0.5 truncate rounded px-1 py-0.5 text-[9px] bg-accent/10 border border-accent/20 text-fg/80"
                          >
                            {t}
                          </div>
                      ))}
                    </div>
                );
              })}
            </div>
          </div>

          {/* ACTIVITY */}
          <aside className="hidden xl:block w-60 shrink-0 border-l border-fg/[0.08] p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg/35">
              Execution log
            </div>
            <div className="mt-3 space-y-2.5 font-mono text-[11px]">
              {syncLog.map(([time, event, detail]) => (
                  <div key={time}>
                    <div className="text-fg/35">{time}</div>
                    <div className="text-fg/75">
                      <span className="text-accent">{event}</span> {detail}
                    </div>
                  </div>
              ))}
            </div>

            <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/35">
              Up next
            </div>
            <div className="mt-3 rounded-lg border border-fg/[0.08] bg-fg/[0.03] p-3">
              <div className="flex items-center gap-2 text-xs">
                <i className="bi bi-instagram text-accent" />
                Instagram Campaign
              </div>
              <div className="mt-1 font-mono text-[10px] text-fg/40">Fri · 10:00</div>
            </div>
          </aside>
        </div>
      </div>
  );
}

export default function LandingPage() {

  const navigate =
      useNavigate();

  return (

      <div className="relative min-h-screen overflow-hidden text-fg">

        <Header />

        {/* ========================================= */}
        {/* AMBIENT BACKGROUND */}
        {/* ========================================= */}

        <div className="absolute inset-x-0 top-0 h-[1400px] pointer-events-none" aria-hidden>
          <div className="absolute inset-0 bg-grid mask-grid-focus" />
          <div className="absolute left-1/2 top-[620px] -translate-x-1/2 w-[900px] max-w-full h-[420px] rounded-full bg-accent/15 blur-[140px]" />
          <div className="absolute left-[20%] top-[480px] w-[380px] h-[380px] rounded-full bg-sky-200/10 blur-[120px]" />
          <div className="absolute right-[18%] top-[520px] w-[320px] h-[320px] rounded-full bg-fg/[0.06] blur-[120px]" />
        </div>

        {/* ========================================= */}
        {/* HERO */}
        {/* ========================================= */}

        <section className="relative z-10 max-w-6xl mx-auto px-6 pt-24 md:pt-32 pb-24 text-center">

          <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="
                inline-flex
                items-center
                gap-2.5
                px-3.5
                py-1.5
                rounded-full
                border
                border-fg/10
                bg-fg/[0.03]
                backdrop-blur-xl
                text-sm
                text-fg/60
              "
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Creative planning, reimagined.
          </motion.div>

          <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="
                mt-8
                text-5xl
                sm:text-6xl
                md:text-7xl
                font-medium
                tracking-tight
                leading-[1.02]
              "
          >
            Turn content chaos
            <br />
            <span className="text-fg/40">into visual clarity.</span>
          </motion.h1>

          <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-7 text-lg leading-8 text-fg/55 max-w-2xl mx-auto"
          >
            A calendar command center for creators, startups, teams,
            and agencies — plan, schedule, share, and export
            every campaign from one place.
          </motion.p>

          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-3 mt-10"
          >
            <PrimaryButton onClick={() => navigate("/signup")}>
              Start Planning
            </PrimaryButton>

            <button
                onClick={() => navigate("/dashboard/gallery")}
                className="
                  px-6
                  py-3
                  rounded-xl
                  font-medium
                  border
                  border-fg/15
                  text-fg/80
                  hover:text-fg
                  hover:bg-fg/5
                  hover:border-fg/25
                  transition-all
                  cursor-pointer
                "
            >
              Explore Workspace
            </button>
          </motion.div>

          {/* DASHBOARD MOCKUP */}
          <motion.div
              id="product"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-20 scroll-mt-24"
          >
            <DashboardMockup />
          </motion.div>
        </section>

        {/* ========================================= */}
        {/* FEATURES */}
        {/* ========================================= */}

        <section id="features" className="relative z-10 max-w-6xl mx-auto px-6 py-28 scroll-mt-16">

          <motion.div {...fadeUp} className="max-w-2xl">
            <Eyebrow>Features</Eyebrow>
            <h2 className="mt-5 text-4xl md:text-5xl font-medium tracking-tight leading-tight">
              Everything needed for
              <span className="text-fg/40"> modern planning.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-14">
            {features.map((feature, i) => (
                <motion.div
                    key={feature.title}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: (i % 3) * 0.08 }}
                    className="
                      group
                      rounded-2xl
                      border
                      border-fg/10
                      bg-fg/[0.03]
                      p-7
                      hover:border-fg/20
                      hover:bg-fg/[0.05]
                      transition-colors
                      duration-300
                    "
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                    <i className={`bi ${feature.icon}`} />
                  </div>

                  <h3 className="mt-6 text-lg font-medium">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-fg/55 leading-7">
                    {feature.description}
                  </p>
                </motion.div>
            ))}
          </div>
        </section>

        {/* ========================================= */}
        {/* SHARE SECTION */}
        {/* ========================================= */}

        <section id="sharing" className="relative z-10 max-w-6xl mx-auto px-6 py-28 scroll-mt-16">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <motion.div {...fadeUp}>
              <Eyebrow>Instant sharing</Eyebrow>
              <h2 className="mt-5 text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                Share calendars
                <span className="text-fg/40"> in one click.</span>
              </h2>
              <p className="mt-6 text-lg leading-8 text-fg/55">
                Send read-only calendar links to teammates,
                clients, or collaborators instantly.
              </p>
            </motion.div>

            <motion.div
                {...fadeUp}
                className="rounded-2xl border border-fg/10 bg-fg/[0.03] backdrop-blur-xl p-5"
            >
              <div className="flex items-center gap-3 rounded-xl border border-fg/10 bg-canvas/60 p-2 pl-4">
                <i className="bi bi-link-45deg text-fg/40" />
                <div className="flex-1 truncate font-mono text-sm text-fg/60">
                  https://timeline.app/shared/calendar/marketing-q2
                </div>
                <button className="px-4 py-2 rounded-lg text-sm font-medium bg-fg text-canvas hover:bg-fg/85 transition-colors cursor-pointer">
                  Copy Link
                </button>
              </div>

              <div className="mt-5 space-y-2 font-mono text-xs">
                {[
                  ["access", "read-only", "anyone with link"],
                  ["viewer", "opened", "2 min ago"],
                  ["export", "png", "1920×1080"],
                ].map(([k, v, meta]) => (
                    <div key={k} className="flex items-center justify-between rounded-lg px-3 py-2 bg-fg/[0.03]">
                      <span className="text-fg/45">{k}</span>
                      <span className="text-accent">{v}</span>
                      <span className="text-fg/35">{meta}</span>
                    </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ========================================= */}
        {/* CTA */}
        {/* ========================================= */}

        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-28">
          <motion.div
              {...fadeUp}
              className="relative overflow-hidden rounded-2xl border border-fg/10 bg-fg/[0.03] px-8 py-20 text-center"
          >
            <div className="absolute inset-0 bg-grid mask-grid-focus pointer-events-none" aria-hidden />
            <div className="absolute left-1/2 -bottom-40 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-accent/15 blur-[120px] pointer-events-none" aria-hidden />

            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight">
                Ready to take control
                <span className="text-fg/40"> of your content?</span>
              </h2>
              <p className="mt-6 text-lg leading-8 text-fg/55 max-w-2xl mx-auto">
                Organize creative workflows, collaborate visually,
                and turn chaos into clarity.
              </p>
              <div className="mt-10">
                <PrimaryButton onClick={() => navigate("/signup")}>
                  Start Free
                </PrimaryButton>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ========================================= */}
        {/* CONTACT */}
        {/* ========================================= */}

        <section className="relative z-10 max-w-6xl mx-auto px-6 pb-28">
          <motion.div
              {...fadeUp}
              className="rounded-2xl border border-fg/10 bg-fg/[0.02] px-8 py-16 text-center"
          >
            <Eyebrow>Developer</Eyebrow>

            <h2 className="mt-5 text-3xl md:text-4xl font-medium tracking-tight">
              Get in touch
            </h2>

            <p className="mt-4 text-lg leading-8 text-fg/55 max-w-xl mx-auto">
              Have feedback, questions, or ideas?
              Reach out on any of these platforms
              or leave a quick note.
            </p>

            <div className="mt-10 flex items-center justify-center gap-3 flex-wrap">
              {socials.map((link) => (
                  <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        flex
                        items-center
                        gap-2.5
                        px-5
                        py-2.5
                        rounded-xl
                        border
                        border-fg/10
                        text-sm
                        text-fg/65
                        hover:text-fg
                        hover:bg-fg/5
                        hover:border-fg/20
                        transition-all
                      "
                  >
                    <i className={`bi ${link.icon}`} />
                    {link.label}
                  </a>
              ))}
            </div>

            <a
                href="https://www.candiq.app/feedback/e3mpAgO7"
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-2
                  mt-8
                  px-6
                  py-3
                  rounded-xl
                  font-medium
                  bg-fg
                  text-canvas
                  hover:bg-fg/85
                  transition-colors
                "
            >
              <i className="bi bi-chat-square-text" />
              Leave Feedback
            </a>
          </motion.div>
        </section>
      </div>
  );
}
