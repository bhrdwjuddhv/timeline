import Sidebar from "./sidebar.jsx";

export default function DashboardLayout({ children }) {
    return (
        <div className="relative flex min-h-screen bg-canvas text-fg transition-colors duration-300">
            <div className="sticky top-0 z-30 flex h-screen shrink-0">
                <Sidebar />
            </div>

            <main className="min-w-0 flex-1 px-2 py-4 sm:pr-4">
                <div className="mx-auto min-h-full max-w-[1800px] rounded-2xl border border-fg/10 bg-surface p-4 sm:p-6 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
