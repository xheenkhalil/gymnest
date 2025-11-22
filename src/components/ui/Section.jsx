import React from 'react';

export default function Section({
    children,
    className = "",
    variant = "default",
    padding = "lg",
    id = ""
}) {
    const variants = {
        default: "bg-[var(--color-bg)]",
        dark: "bg-[#000000]",
        surface: "bg-[var(--color-surface)]",
        gradient: "bg-gradient-to-b from-[var(--color-bg)] to-[var(--color-surface)]",
    };

    const paddings = {
        none: "",
        sm: "py-12",
        md: "py-20",
        lg: "py-32",
    };

    return (
        <section
            id={id}
            className={`relative w-full ${variants[variant]} ${paddings[padding]} ${className}`}
        >
            {children}
        </section>
    );
}
