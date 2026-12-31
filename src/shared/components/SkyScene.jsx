import Header from "./header/header.jsx";

/* Kept to the edges and below the nav so white text never lands on them. */
export function Clouds({ children }) {
  return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <img src="/cloud-1.webp" alt="" className="cloud -left-24 top-[400px] w-64 md:-left-20 md:top-[130px] md:w-[clamp(300px,31vw,560px)]" />
        <img src="/cloud-2.webp" alt="" className="cloud -right-28 top-[415px] w-72 [--sway:-24px] [animation-duration:55s] md:-right-24 md:top-[210px] md:w-[clamp(320px,34vw,620px)]" />
        <img src="/cloud-1.webp" alt="" className="cloud right-[23%] top-[88px] hidden w-32 opacity-60 [--sway:44px] [animation-duration:70s] xl:block" />
        {children}
      </div>
  );
}

/* Full-page scene for the pages people see before they are inside the app. */
export default function SkyScene({ children }) {
  return (
      <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-linear-to-b from-sky from-40% to-sky-low text-white">
        <Clouds />
        <div className="hills absolute inset-x-0 bottom-0 -z-10 h-[300px] md:h-[400px]" aria-hidden />
        <Header />
        <div className="relative z-10 flex flex-1 items-center justify-center px-5 pb-24 pt-10">
          {children}
        </div>
      </div>
  );
}
