import { Clouds } from "@/shared/components/SkyScene.jsx";

export default function MaintenancePage() {
    return (
        <main className="relative isolate flex min-h-screen flex-col items-center overflow-hidden bg-linear-to-b from-sky from-40% to-sky-low px-5 pt-14 text-center md:justify-center md:pb-40 md:pt-0 text-white">
            <Clouds />
            <div className="hills absolute inset-x-0 bottom-0 -z-10 h-[300px] md:h-[400px]" aria-hidden />

            <div className="relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-3 text-lg font-medium tracking-tight">
                    <img src="/logo.webp" alt="" className="h-9 w-9 rounded-lg object-cover" />
                    Timeline
                </div>
                <h1 className="mt-10 max-w-2xl text-balance text-5xl font-light md:text-7xl">
                    We&rsquo;ll be back soon
                </h1>
                <p className="mt-6 max-w-md text-balance text-lg leading-8">
                    Timeline is down for maintenance while we make some improvements. Please check back in a little while.
                </p>
            </div>
        </main>
    );
}
