import React, { useId } from "react";

function Select(
    {
        options = [],
        label,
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

            <div className="relative">

                <select
                    ref={ref}
                    id={id}
                    className={`
                        w-full
                        appearance-none
                        px-5
                        py-4
                        rounded-xl
                        border
                        border-fg/10 bg-fg/[0.03] text-fg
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
                >
                    {options.map((option) => (
                        <option
                            key={option.value || option}
                            value={option.value || option}
                            className="bg-surface text-fg"
                        >
                            {option.label || option}
                        </option>
                    ))}
                </select>

                {/* Dropdown Icon */}
                <div
                    className="
                        pointer-events-none
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-fg/40
                    "
                >
                    <i className="bi bi-chevron-down"></i>
                </div>
            </div>
        </div>
    );
}

export default React.forwardRef(Select);