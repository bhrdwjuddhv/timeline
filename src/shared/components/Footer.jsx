import { motion } from "motion/react";
import { Link } from "react-router-dom";

/*
=========================================
SOCIAL LINKS
=========================================
*/

const socialLinks = [

    {
        name: "GitHub",

        icon: "bi-github",

        url: "https://github.com/bhrdwjuddhv",

        glow: "hover:shadow-accent/25",
    },

    {
        name: "LinkedIn",

        icon: "bi-linkedin",

        url: "https://www.linkedin.com/in/bhrdwjuddhv/",

        glow: "hover:shadow-accent/25",
    },

    {
        name: "Twitter",

        icon: "bi-twitter-x",

        url: "https://x.com/uddhavbhard",

        glow: "hover:shadow-accent/25",
    },

];

/*
=========================================
FOOTER
=========================================
*/

export default function Footer() {

    return (

        <footer
            className="
                relative

                border-t
                border-fg/[0.06]

                bg-canvas

                overflow-hidden
            "
        >

            {/* BACKGROUND GLOWS */}

            <div
                className="
                    absolute
                    top-[-180px]
                    left-[-120px]

                    w-[360px]
                    h-[360px]

                    rounded-full

                    bg-accent/10

                    blur-[140px]
                "
            />

            <div
                className="
                    absolute
                    bottom-[-200px]
                    right-[-100px]

                    w-[380px]
                    h-[380px]

                    rounded-full

                    bg-accent/10

                    blur-[150px]
                "
            />

            {/* GRID OVERLAY */}

            <div
                className="
                    absolute
                    inset-0

                    bg-grid
                "
            />

            <motion.div

                initial={{
                    opacity: 0,
                    y: 20,
                }}

                whileInView={{
                    opacity: 1,
                    y: 0,
                }}

                transition={{
                    duration: 0.5,
                }}

                viewport={{
                    once: true,
                }}

                className="
                    relative
                    z-10

                    max-w-7xl
                    mx-auto

                    px-6
                    py-16

                    flex
                    flex-col
                    lg:flex-row

                    items-start
                    lg:items-center

                    justify-between

                    gap-12
                "
            >

                {/* LEFT */}

                <div>

                    {/* BRAND */}

                    <div
                        className="
                            flex
                            items-center
                            gap-5
                        "
                    >

                        <div
                            className="
                                relative

                                w-16
                                h-16

                                rounded-2xl

                                bg-accent/10 text-accent ring-1 ring-inset ring-accent/20
                                
                                
                                

                                flex
                                items-center
                                justify-center

                                shadow-[0_0_60px_rgba(0,195,201,0.35)]
                            "
                        >

                            <div
                                className="
                                    absolute
                                    inset-[1px]

                                    rounded-2xl

                                    bg-surface
                                "
                            />

                            <i
                                className="
                                    bi
                                    bi-calendar-week-fill

                                    relative
                                    z-10

                                    text-fg
                                    text-2xl
                                "
                            ></i>

                        </div>

                        <div>

                            <h2
                                className="
                                    text-3xl
                                    font-medium
                                    tracking-tight

                                    text-fg
                                "
                            >
                                Timeline
                            </h2>

                            <p
                                className="
                                    mt-1

                                    text-sm
                                    text-fg/45
                                "
                            >
                                Plan visually. Sync seamlessly.
                            </p>

                        </div>
                    </div>

                    {/* DESCRIPTION */}

                    <p
                        className="
                            mt-7

                            max-w-xl

                            text-[15px]
                            leading-8

                            text-fg/42
                        "
                    >
                        Built for creators, planners,
                        teams and digital workflows —
                        combining immersive visuals,
                        fluid organization and powerful
                        local-first performance.
                    </p>

                </div>

                {/* RIGHT */}

                <div
                    className="
                        flex
                        flex-col

                        items-start
                        lg:items-end

                        gap-7
                    "
                >

                    {/* CONTACT DEVELOPER */}

                    <div
                        className="
                            text-xs
                            uppercase
                            tracking-[0.2em]
                            text-fg/30
                            font-semibold
                        "
                    >
                        Contact developer
                    </div>

                    {/* SOCIALS */}

                    <div
                        className="
                            flex
                            items-center
                            gap-4
                        "
                    >

                        {socialLinks.map((social) => (

                            <a
                                key={social.name}

                                href={social.url}

                                target="_blank"

                                rel="noreferrer"

                                aria-label={social.name}

                                className={`
                                    group

                                    relative

                                    w-14
                                    h-14

                                    rounded-2xl

                                    border
                                    border-fg/[0.08]

                                    bg-fg/[0.03]

                                    flex
                                    items-center
                                    justify-center

                                    text-fg/60
                                    text-lg

                                    shadow-lg

                                    hover:bg-fg/[0.08]
                                    hover:text-fg
                                    hover:-translate-y-1

                                    ${social.glow}

                                    transition-all
                                    duration-300
                                `}
                            >

                                <div
                                    className="
                                        absolute
                                        inset-0

                                        rounded-2xl

                                        bg-fg/[0.04]

                                        opacity-0

                                        group-hover:opacity-100

                                        transition-opacity
                                    "
                                />

                                <i
                                    className={`
                                        bi
                                        ${social.icon}

                                        relative
                                        z-10
                                    `}
                                ></i>

                            </a>
                        ))}
                    </div>

                

                    {/* FEEDBACK */}

                    <a
                        href="https://www.candiq.app/feedback/e3mpAgO7"
                        target="_blank"
                        rel="noreferrer"
                        className="
                            px-5
                            py-3

                            rounded-2xl

                            border
                            border-fg/10

                            bg-fg/[0.03]

                            text-sm
                            font-semibold
                            text-fg/70

                            hover:bg-fg/[0.07]
                            hover:text-fg

                            transition-all
                            duration-300
                        "
                    >
                        Leave feedback
                    </a>

                    {/* TERMS & PRIVACY */}

                    <div
                        className="
                            flex
                            items-center
                            gap-5
                        "
                    >

                        <Link
                            to="/terms"
                            className="
                                text-xs
                                text-fg/30
                                hover:text-fg/60
                                transition-colors
                            "
                        >
                            Terms of Use
                        </Link>

                        <span className="text-fg/15 text-xs">·</span>

                        <Link
                            to="/privacy"
                            className="
                                text-xs
                                text-fg/30
                                hover:text-fg/60
                                transition-colors
                            "
                        >
                            Privacy Policy
                        </Link>

                    </div>

                    {/* COPYRIGHT */}

                    <div
                        className="
                            text-xs
                            tracking-wide
                            text-fg/25
                        "
                    >
                        © 2026 Timeline.
                    </div>

                </div>
            </motion.div>
        </footer>
    );
}