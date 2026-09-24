import React from "react";

function Button({
                    children,
                    type = "button",
                    variant = "primary",
                    className = "",
                    ...props
                }) {

    const baseStyles = `
        inline-flex
        items-center
        justify-center
        gap-2
        px-6
        py-3.5
        rounded-2xl
        font-medium
        transition-all
        duration-200
        hover:scale-[1.01]
        active:scale-[0.98]
        disabled:opacity-50
        disabled:cursor-not-allowed
        disabled:hover:scale-100
    `;

    const variants = {
        primary: `
            bg-fg
            text-canvas
            hover:bg-fg/85
        `,

        secondary: `
            border
            border-fg/15
            bg-transparent
            text-fg
            hover:bg-fg/5
            hover:border-fg/25
        `,

        danger: `
            bg-red-500
            text-white
            hover:bg-red-600
        `,

        ghost: `
            text-fg/60
            hover:text-fg
            hover:bg-fg/5
        `,
    };

    return (
        <button
            type={type}
            className={`
                hover:cursor-pointer
                ${baseStyles}
                ${variants[variant]}
                ${className}
            `}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
