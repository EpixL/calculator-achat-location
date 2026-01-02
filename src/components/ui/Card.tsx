import clsx from 'clsx';
import type { HTMLAttributes } from 'react';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={clsx("bg-white text-gray-900 rounded-xl shadow-sm border border-gray-100 p-6", className)}
            {...props}
        />
    );
}
