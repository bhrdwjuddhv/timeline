import { useState, useEffect } from "react";

function useIsMobile() {

    const [isMobile, setIsMobile] = useState(
        () => window.matchMedia("(max-width: 767px)").matches
    );

    useEffect(() => {

        const mq = window.matchMedia("(max-width: 767px)");

        const handler = (e) => setIsMobile(e.matches);

        mq.addEventListener("change", handler);

        return () => mq.removeEventListener("change", handler);

    }, []);

    return isMobile;
}

export default function MobileGate({ children }) {

    const isMobile = useIsMobile();

    if (!isMobile) return children;

    return (

        <div
            className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-canvas
                overflow-hidden
                relative
                px-6
            "
        >



            {/* CONTENT */}

            <div
                className="
                    relative
                    z-10

                    flex
                    flex-col
                    items-center
                    text-center

                    max-w-sm
                "
            >

                {/* ICON */}

                <div
                    className="
                        w-24
                        h-24

                        rounded-2xl

                        bg-accent/10 text-accent ring-1 ring-inset ring-accent/20
                        
                        
                        

                        flex
                        items-center
                        justify-center

                        shadow-2xl
                        
                    "
                >

                    <i className="bi bi-display text-fg text-4xl"></i>

                </div>

                {/* TITLE */}

                <h1
                    className="
                        mt-8

                        text-3xl
                        font-normal
                        tracking-tight

                        text-fg
                    "
                >
                    Open on desktop
                </h1>

                {/* TEXT */}

                <p
                    className="
                        mt-4

                        text-fg/50
                        leading-7
                    "
                >
                    Your calendars need a bigger screen.
                    Open it on a laptop or desktop.
                </p>

            </div>
        </div>
    );
}
