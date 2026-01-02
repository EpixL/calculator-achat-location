import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    suffix?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className, suffix, ...props }, ref) => {
        return (
            <div className={clsx("flex flex-col gap-1.5", className)}>
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
                <div className="relative">
                    <input
                        ref={ref}
                        className={clsx(
                            "w-full px-3 py-2 rounded-md border text-sm text-gray-900 bg-white shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors",
                            error
                                ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                                : "border-gray-200 focus:border-blue-500 focus:ring-blue-100",
                            suffix && "pr-8"
                        )}
                        {...props}
                    />
                    {suffix && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
                            {suffix}
                        </span>
                    )}
                </div>
                {error && (
                    <p className="text-xs text-red-600">{error}</p>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";
