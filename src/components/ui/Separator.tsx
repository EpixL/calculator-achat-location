import clsx from 'clsx';
import type { HTMLAttributes } from 'react';

export function Separator({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={clsx("h-[1px] w-full bg-gray-200 my-4", className)}
            {...props}
        />
    );
}
