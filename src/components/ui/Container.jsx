import React from 'react';

export default function Container({
    children,
    className = "",
    size = "lg"
}) {
    const sizes = {
        sm: "max-w-3xl",
        md: "max-w-5xl",
        lg: "max-w-7xl",
        full: "max-w-full",
    };

    return (
        <div className={`mx-auto px-6 md:px-8 w-full ${sizes[size]} ${className}`}>
            {children}
        </div>
    );
}
