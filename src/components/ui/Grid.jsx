import React from 'react';

export default function Grid({
    children,
    className = "",
    cols = 3,
    gap = "lg"
}) {
    const gridCols = {
        1: "grid-cols-1",
        2: "grid-cols-1 md:grid-cols-2",
        3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    };

    const gaps = {
        sm: "gap-4",
        md: "gap-8",
        lg: "gap-12",
    };

    return (
        <div className={`grid ${gridCols[cols]} ${gaps[gap]} ${className}`}>
            {children}
        </div>
    );
}
