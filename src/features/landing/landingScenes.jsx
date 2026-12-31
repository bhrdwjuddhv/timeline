import { useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const PLATFORM_COLORS = {
  instagram: "#E4405F",
  youtube: "#FF0000",
  linkedin: "#0A66C2",
  "twitter-x": "#000000",
  pinterest: "#E60023",
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function Post({ title, platform, className = "", ...props }) {
  return (
      <div
          {...props}
          className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[11px] font-medium text-white ${className}`}
          style={{ backgroundColor: PLATFORM_COLORS[platform] }}
      >
        <i className={`bi bi-${platform} shrink-0`} />
        <span className="truncate">{title}</span>
      </div>
  );
}

/*
======================================================
HERO CALENDAR
A working miniature of the month view: posts can be
dragged between days, and the window tilts slightly
towards the pointer.
======================================================
*/

const START_POSTS = [
  { id: 1, title: "Reel teaser", platform: "instagram", day: 2 },
  { id: 2, title: "Founder story", platform: "linkedin", day: 4 },
  { id: 3, title: "Launch video", platform: "youtube", day: 5 },
  { id: 4, title: "Launch thread", platform: "twitter-x", day: 5 },
  { id: 5, title: "Moodboard", platform: "pinterest", day: 7 },
  { id: 6, title: "Q&A clip", platform: "instagram", day: 10 },
  { id: 7, title: "Case study", platform: "linkedin", day: 12 },
  { id: 8, title: "Behind the scenes", platform: "youtube", day: 13 },
  { id: 9, title: "Poll", platform: "twitter-x", day: 9 },
];

export function HeroCalendar({ pointerX, pointerY }) {
  const [posts, setPosts] = useState(START_POSTS);
  const [dragId, setDragId] = useState(null);
  const [overDay, setOverDay] = useState(null);

  const reduce = useReducedMotion();
  const range = reduce ? 0 : 1;
  const spring = { stiffness: 60, damping: 18 };
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-4 * range, 4 * range]), spring);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [3 * range, -2 * range]), spring);

  const endDrag = () => {
    setDragId(null);
    setOverDay(null);
  };

  const drop = (day) => {
    setPosts((all) => all.map((p) => (p.id === dragId ? { ...p, day } : p)));
    endDrag();
  };

  return (
      <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1600 }}
          className="flex h-[620px] w-[820px] md:w-full overflow-hidden rounded-2xl bg-surface text-left text-fg shadow-[0_30px_80px_rgba(0,25,35,0.45)]"
      >
        <aside className="hidden md:block w-48 shrink-0 border-r border-fg/10 p-4">
          <div className="flex items-center gap-2 font-medium">
            <img src="/logo.webp" alt="" className="w-6 h-6 rounded-md object-cover" />
            Timeline
          </div>
          <div className="mt-6 text-xs text-fg/55">Calendars</div>
          {[
            ["bi-rocket-takeoff", "Spring launch", true],
            ["bi-cup-hot", "Oak Street Coffee"],
            ["bi-person-video", "Personal brand"],
          ].map(([icon, name, active]) => (
              <div
                  key={name}
                  className={`mt-1.5 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs ${active ? "bg-accent/10 text-fg" : "text-fg/60"}`}
              >
                <i className={`bi ${icon} ${active ? "text-accent" : ""}`} />
                {name}
              </div>
          ))}
        </aside>

        <div className="flex flex-1 min-w-0 flex-col">
          <div className="flex h-14 shrink-0 items-center gap-3 border-b border-fg/10 px-5 text-sm">
            <span className="font-medium">Spring launch</span>
            <span className="text-fg/55">March</span>
            <span className="ml-auto flex items-center gap-1.5 text-xs text-fg/60">
              <i className="bi bi-arrows-move" />
              Drag a post to another day
            </span>
            <span className="rounded-lg bg-fg px-3 py-1.5 text-xs font-medium text-canvas">Share</span>
          </div>

          <div className="grid grid-cols-7 px-3 pt-3 text-xs text-fg/55">
            {WEEKDAYS.map((d) => <div key={d} className="px-2">{d}</div>)}
          </div>

          <div className="grid flex-1 grid-cols-7 auto-rows-[104px] gap-1.5 p-3 pt-2">
            {Array.from({ length: 35 }, (_, i) => i + 1).map((day) => (
                <div
                    key={day}
                    onDragOver={(e) => {
                      if (dragId === null) return;
                      e.preventDefault();
                      setOverDay(day);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      drop(day);
                    }}
                    className={`min-w-0 rounded-lg border p-1.5 transition-colors ${
                        overDay === day
                            ? "border-accent bg-accent/15"
                            : "border-fg/10 bg-fg/[0.03]"
                    }`}
                >
                  <div className="mb-1 text-right text-[11px] text-fg/60">{day <= 31 ? day : day - 31}</div>
                  <div className="space-y-1">
                    {posts.filter((p) => p.day === day).map((p) => (
                        <Post
                            key={p.id}
                            title={p.title}
                            platform={p.platform}
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.setData("text/plain", p.title);
                              setDragId(p.id);
                            }}
                            onDragEnd={endDrag}
                            className={`cursor-grab active:cursor-grabbing ${dragId === p.id ? "opacity-40" : ""}`}
                        />
                    ))}
                  </div>
                </div>
            ))}
          </div>
        </div>
      </motion.div>
  );
}

/*
======================================================
FEATURE CARDS
======================================================
*/

function SceneCard({ title, text, className = "", hillsClass = "h-44", children, ...props }) {
  return (
      <motion.article
          {...props}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`relative isolate overflow-hidden rounded-2xl bg-field text-white scroll-mt-8 ${className}`}
      >
        <div className={`hills absolute inset-x-0 bottom-0 -z-10 ${hillsClass}`} aria-hidden />
        <div className="p-7 md:p-9">
          <h3 className="font-serif font-light text-3xl md:text-4xl">{title}</h3>
          <p className="mt-3 max-w-md leading-7 text-white/85">{text}</p>
        </div>
        {children}
      </motion.article>
  );
}

/* Two linked discs that spring back when pulled apart. */
export function ShareCard() {
  const ax = useMotionValue(0);
  const ay = useMotionValue(0);
  const bx = useMotionValue(0);
  const by = useMotionValue(0);

  const disc =
      "absolute grid place-items-center rounded-full bg-white text-[#06262d] shadow-xl shadow-black/25 cursor-grab active:cursor-grabbing touch-none";
  const drag = {
    drag: true,
    dragSnapToOrigin: true,
    dragElastic: 0.5,
    dragConstraints: { left: -50, right: 50, top: -30, bottom: 30 },
    dragTransition: { bounceStiffness: 260, bounceDamping: 12 },
  };

  return (
      <SceneCard
          id="sharing"
          className="min-h-[480px] lg:col-span-2"
          title="Share the plan with a link"
          text="Send a read-only calendar. Clients can see what's coming without making an account."
      >
        <div className="absolute bottom-24 left-1/2 h-40 w-64 -translate-x-1/2" aria-hidden>
          <svg className="absolute inset-0 h-full w-full overflow-visible">
            <motion.line
                x1={useTransform(ax, (v) => v + 56)}
                y1={useTransform(ay, (v) => v + 56)}
                x2={useTransform(bx, (v) => v + 212)}
                y2={useTransform(by, (v) => v + 108)}
                stroke="white"
                strokeWidth="8"
            />
          </svg>
          <motion.div {...drag} style={{ x: ax, y: ay }} className={`${disc} left-0 top-0 h-28 w-28 text-5xl`}>
            <i className="bi bi-calendar-week" />
          </motion.div>
          <motion.div {...drag} style={{ x: bx, y: by }} className={`${disc} left-[168px] top-16 h-[88px] w-[88px] text-4xl`}>
            <i className="bi bi-person-check" />
          </motion.div>
        </div>
      </SceneCard>
  );
}

const WEEK_POSTS = [
  { title: "Reel", platform: "instagram", day: 1, time: "09:00" },
  { title: "Story", platform: "linkedin", day: 3, time: "11:30" },
  { title: "Video", platform: "youtube", day: 4, time: "10:00" },
  { title: "Thread", platform: "twitter-x", day: 4, time: "15:00" },
];

function ViewPreview({ view }) {
  if (view === "Day") {
    return (
        <div className="space-y-2">
          {["10:00", "11:00", "12:00", "13:00", "14:00", "15:00"].map((hour) => {
            const post = WEEK_POSTS.find((p) => p.day === 4 && p.time === hour);
            return (
                <div key={hour} className="flex h-7 items-center gap-3 border-t border-fg/10 text-xs text-fg/60">
                  <span className="w-10">{hour}</span>
                  {post && <Post {...post} className="w-48" />}
                </div>
            );
          })}
        </div>
    );
  }

  const rows = view === "Month" ? 4 : 1;
  return (
      <div className="grid grid-cols-7 gap-1.5">
        {WEEKDAYS.map((d) => <div key={d} className="text-xs text-fg/55">{d}</div>)}
        {Array.from({ length: rows * 7 }, (_, i) => (
            <div
                key={i}
                className={`min-w-0 space-y-1 rounded-md border border-fg/10 bg-fg/[0.03] p-1 ${rows === 1 ? "h-[196px]" : "h-[45px]"}`}
            >
              {WEEK_POSTS.filter((p) => p.day === i % 7).map((p) => (
                  rows === 1
                      ? <Post key={p.title} {...p} />
                      : <div
                          key={p.title}
                          className="h-1.5 rounded-full"
                          style={{ backgroundColor: PLATFORM_COLORS[p.platform], opacity: (i + p.title.length) % 3 ? 1 : 0 }}
                      />
              ))}
            </div>
        ))}
      </div>
  );
}

export function ViewsCard() {
  const [view, setView] = useState("Week");

  return (
      <SceneCard
          className="min-h-[480px] lg:col-span-3"
          title="Zoom from month to day"
          text="Plan the month, balance the week, then see what goes out today."
      >
        <div className="mx-7 mb-14 rounded-2xl bg-surface p-4 text-fg shadow-xl shadow-black/25 md:mx-9">
          <div className="mb-4 flex gap-1" role="group" aria-label="Calendar view">
            {["Month", "Week", "Day"].map((v) => (
                <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                    className={`rounded-lg px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                        view === v ? "bg-fg text-canvas" : "text-fg/65 hover:bg-fg/5 hover:text-fg"
                    }`}
                >
                  {v}
                </button>
            ))}
          </div>
          <div className="h-[222px] overflow-hidden">
            <ViewPreview view={view} />
          </div>
        </div>
      </SceneCard>
  );
}

const CAMPAIGNS = [
  { title: "Teaser week", platform: "instagram", from: 2, to: 9 },
  { title: "Launch on YouTube", platform: "youtube", from: 7, to: 17 },
  { title: "Customer stories", platform: "linkedin", from: 12, to: 25 },
  { title: "Spring boards", platform: "pinterest", from: 18, to: 28 },
];
const DAYS = 28;

/* Moving across the chart reads out how many campaigns run that day. */
export function CampaignCard() {
  const [day, setDay] = useState(16);
  const live = CAMPAIGNS.filter((c) => c.from <= day && day <= c.to).length;
  const at = `${((day - 0.5) / DAYS) * 100}%`;

  return (
      <SceneCard
          className="min-h-[440px] lg:col-span-5"
          hillsClass="h-52"
          title="See campaigns overlap"
          text="Posts can span several days, so you can spot a crowded week before it happens."
      >
        <div
            className="relative mx-7 mb-28 cursor-crosshair touch-pan-y md:mx-9"
            onPointerMove={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const next = Math.ceil(((e.clientX - box.left) / box.width) * DAYS);
              setDay(Math.min(DAYS, Math.max(1, next)));
            }}
        >
          <div className="space-y-2 pt-10">
            {CAMPAIGNS.map((c) => (
                <div key={c.title} className="rounded-lg bg-white/[0.07]">
                  <div style={{ marginLeft: `${((c.from - 1) / DAYS) * 100}%`, width: `${((c.to - c.from + 1) / DAYS) * 100}%` }}>
                    <Post
                        title={c.title}
                        platform={c.platform}
                        className={`h-9 transition-opacity ${c.from <= day && day <= c.to ? "" : "opacity-75"}`}
                    />
                  </div>
                </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: at }}>
            <span className="absolute left-0 top-0 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-3 py-1 text-sm font-medium text-[#06262d]">
              March {day}: {live} running
            </span>
          </div>
        </div>
      </SceneCard>
  );
}
