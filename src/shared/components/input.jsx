import React, { useId } from "react";

const Input = React.forwardRef(function Input(
    {
        label,
        type = "text",
        className = "",
        ...props
    },
    ref
) {
    const id = useId();

    return (
        <div className="w-full">

            {label && (
                <label
                    htmlFor={id}
                    className="
                        inline-block
                        mb-3
                        text-sm
                        font-semibold
                        tracking-wide
                        text-fg/70
                    "
                >
                    {label}
                </label>
            )}

            <input
                type={type}
                id={id}
                ref={ref}
                className={`
                    w-full
                    px-5
                    py-4
                    rounded-xl
                    border
                    border-fg/10 bg-fg/[0.03] text-fg
                    placeholder:text-fg/30
                    outline-none
                    transition-all
                    duration-300
                    focus:border-accent/50
                    focus:ring-4
                    focus:ring-accent/10
                    hover:border-fg/20
                    ${className}
                `}
                {...props}
            />
        </div>
    );
});

export default Input;