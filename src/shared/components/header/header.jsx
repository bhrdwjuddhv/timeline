import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { useTheme } from "@/app/providers/ThemeContext.jsx";

export default function Header() {

    const navigate = useNavigate();

    const { theme, toggleTheme } = useTheme();

    const authStatus = useSelector(
        (state) => state.auth.status
    );

    const navItems = [
        {
            label: "Product",
            href: "/#product",
        },
        {
            label: "Features",
            href: "/#features",
        },
        {
            label: "Sharing",
            href: "/#sharing",
        },
    ];

    return (

        <header
            className="
                sticky
                top-0
                z-30

                h-[72px]

                border-b
                border-fg/[0.06]

                bg-canvas/70
                backdrop-blur-xl
            "
        >

            <div
                className="
                    h-full
                    max-w-7xl
                    mx-auto
                    px-6

                    grid
                    grid-cols-[1fr_auto_1fr]
                    items-center
                "
            >

                {/* LOGO */}
                <button
                    onClick={() => navigate("/")}
                    className="
                        flex
                        items-center
                        gap-3
                        justify-self-start
                        cursor-pointer
                    "
                >

                    <img
                        src="/logo.webp"
                        alt=""
                        className="
                            w-8
                            h-8
                            rounded-lg
                            object-cover
                            ring-1
                            ring-fg/10
                        "
                    />

                    <span className="text-lg font-medium tracking-tight">
                        Timeline
                    </span>
                </button>

                {/* CENTER NAV */}
                <nav
                    className="
                        hidden
                        lg:flex
                        items-center
                        gap-8
                    "
                >

                    {
                        navItems.map((item) => (

                            <a
                                key={item.label}
                                href={item.href}
                                className="
                                    text-sm
                                    text-fg/55
                                    hover:text-fg
                                    transition-colors
                                "
                            >
                                {item.label}
                            </a>
                        ))
                    }
                </nav>

                {/* RIGHT */}
                <div
                    className="
                        col-start-3
                        justify-self-end
                        flex
                        items-center
                        gap-2
                    "
                >

                    <button
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        className="
                            w-9
                            h-9
                            rounded-lg
                            flex
                            items-center
                            justify-center
                            text-fg/55
                            hover:text-fg
                            hover:bg-fg/5
                            transition-colors
                            cursor-pointer
                        "
                    >
                        <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} />
                    </button>

                    {
                        authStatus ? (

                            <button
                                onClick={() =>
                                    navigate("/dashboard")
                                }
                                className="
                                    px-4
                                    py-2
                                    rounded-lg
                                    text-sm
                                    font-medium
                                    bg-fg
                                    text-canvas
                                    hover:bg-fg/85
                                    transition-colors
                                    cursor-pointer
                                "
                            >
                                Open Workspace
                            </button>

                        ) : (

                            <>
                                <Link
                                    to="/login"
                                    className="
                                        px-4
                                        py-2
                                        text-sm
                                        text-fg/55
                                        hover:text-fg
                                        transition-colors
                                    "
                                >
                                    Log in
                                </Link>

                                <Link
                                    to="/signup"
                                    className="
                                        px-4
                                        py-2
                                        rounded-lg
                                        text-sm
                                        font-medium
                                        bg-fg
                                        text-canvas
                                        hover:bg-fg/85
                                        transition-colors
                                    "
                                >
                                    Start Free
                                </Link>
                            </>
                        )
                    }
                </div>
            </div>
        </header>
    );
}
