'use client';

import { useEffect, useState } from 'react';

export default function CopyRight() {
    const [year, setYear] = useState('2027');

    useEffect(() => {
        const timer = setTimeout(() => {
            setYear(new Date().getFullYear().toString());
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    return (
        <p suppressHydrationWarning>
            © {year} Saeid Shojaei. All rights reserved.
        </p>
    );
}
