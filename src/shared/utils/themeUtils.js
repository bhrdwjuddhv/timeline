/*
=====================================================
CALENDAR THEMES

Surfaces come from the global light/dark tokens
(bg-canvas, bg-surface, text-fg), so every calendar
follows the app mode. A theme only picks the accent
used for tasks, highlights and glows.

Names match earlier themes where possible so saved
choices survive; unknown names fall back to themes[0].
=====================================================
*/

const surfaces = {
  background: "bg-canvas",
  toolbar: "bg-surface",
  sidebar: "bg-surface",
  card: "bg-surface",
  cell: "bg-fg/[0.02]",
  cellHover: "hover:bg-fg/[0.04]",
  border: "border-fg/10",
  text: "text-fg",
  secondaryText: "text-fg/50",
};

export const themes = [
  {
    ...surfaces,
    name: "Signal",
    accent: "bg-accent",
    glow: "shadow-accent/20",
    taskGradient: "bg-accent/10 border-accent/25",
    hover: "hover:border-accent/40",
  },
  {
    ...surfaces,
    name: "Emerald Pulse",
    accent: "bg-emerald-500",
    glow: "shadow-emerald-500/20",
    taskGradient: "bg-emerald-500/10 border-emerald-500/25",
    hover: "hover:border-emerald-500/40",
  },
  {
    ...surfaces,
    name: "Ember Noir",
    accent: "bg-amber-500",
    glow: "shadow-amber-500/20",
    taskGradient: "bg-amber-500/10 border-amber-500/25",
    hover: "hover:border-amber-500/40",
  },
  {
    ...surfaces,
    name: "Velvet Rose",
    accent: "bg-rose-500",
    glow: "shadow-rose-500/20",
    taskGradient: "bg-rose-500/10 border-rose-500/25",
    hover: "hover:border-rose-500/40",
  },
  {
    ...surfaces,
    name: "Cosmic Violet",
    accent: "bg-violet-500",
    glow: "shadow-violet-500/20",
    taskGradient: "bg-violet-500/10 border-violet-500/25",
    hover: "hover:border-violet-500/40",
  },
  {
    ...surfaces,
    name: "Graphite Paper",
    accent: "bg-zinc-500",
    glow: "shadow-zinc-500/20",
    taskGradient: "bg-fg/[0.06] border-fg/15",
    hover: "hover:border-fg/30",
  },
];

const CALENDAR_THEMES_KEY =
    "calendarThemes";

export function getCalendarTheme(
    calendarName
) {

  try {

    const calendarThemes =
        JSON.parse(
            localStorage.getItem(
                CALENDAR_THEMES_KEY
            )
        ) || {};

    const themeName =
        calendarThemes[calendarName];

    return (
        themes.find(
            (t) =>
                t.name === themeName
        ) || themes[0]
    );

  } catch {

    return themes[0];
  }
}

export function setCalendarTheme(
    calendarName,
    themeName
) {

  try {

    const calendarThemes =
        JSON.parse(
            localStorage.getItem(
                CALENDAR_THEMES_KEY
            )
        ) || {};

    calendarThemes[calendarName] =
        themeName;

    localStorage.setItem(
        CALENDAR_THEMES_KEY,
        JSON.stringify(calendarThemes)
    );

  } catch (e) {

    console.error(
        "Failed to save theme",
        e
    );
  }
}