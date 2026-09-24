import React from "react";
import { useNavigate } from "react-router-dom";
import { performLogout } from "@/shared/utils/logoutService.js";

function LogoutBtn() {

    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            await performLogout();
            navigate("/login");
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    return (
        <button
            onClick={logoutHandler}
            className="
                group
                relative
                overflow-hidden
                px-5
                py-3
                rounded-2xl
                border
                border-fg/10
                bg-fg/5
                backdrop-blur-2xl
                hover:bg-fg/10
                transition-all
                duration-300
                hover:scale-[1.02]
                shadow-lg
                
                flex
                items-center
                gap-3
                text-fg/80
                hover:text-fg
            "
        >
            {/* Glow */}
            <div className="
                absolute
                inset-0
                opacity-0
                group-hover:opacity-100
                transition
                duration-500
                
                
                
                
            " />

            {/* Icon */}
            <div className="
                relative
                z-10
                w-9
                h-9
                rounded-xl
                bg-accent/10 text-accent ring-1 ring-inset ring-accent/20
                
                
                flex
                items-center
                justify-center
                shadow-lg
                
            ">
                <i className="bi bi-box-arrow-right text-fg text-sm"></i>
            </div>

            {/* Text */}
            <span className="relative z-10 font-semibold tracking-wide">
                Logout
            </span>
        </button>
    );
}

export default LogoutBtn;
