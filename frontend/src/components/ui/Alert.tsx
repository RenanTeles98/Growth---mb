import React from "react";

interface AlertProps {
    children: React.ReactNode;
    variant?: "info" | "success" | "warning" | "error";
    title?: string;
    className?: string;
}

export function Alert({ children, variant = "info", title, className = "" }: AlertProps) {
    const variants = {
        info: {
            bg: "bg-blue-50 dark:bg-blue-900/20",
            border: "border-blue-200 dark:border-blue-800",
            text: "text-blue-800 dark:text-blue-400",
            icon: "ℹ️",
        },
        success: {
            bg: "bg-green-50 dark:bg-green-900/20",
            border: "border-green-200 dark:border-green-800",
            text: "text-green-800 dark:text-green-400",
            icon: "✓",
        },
        warning: {
            bg: "bg-yellow-50 dark:bg-yellow-900/20",
            border: "border-yellow-200 dark:border-yellow-800",
            text: "text-yellow-800 dark:text-yellow-400",
            icon: "⚠️",
        },
        error: {
            bg: "bg-red-50 dark:bg-red-900/20",
            border: "border-red-200 dark:border-red-800",
            text: "text-red-800 dark:text-red-400",
            icon: "✕",
        },
    };

    const style = variants[variant];

    return (
        <div
            className={`${style.bg} ${style.border} ${style.text} border rounded-lg px-4 py-3 ${className}`}
        >
            <div className="flex gap-3">
                <span className="text-lg">{style.icon}</span>
                <div className="flex-1">
                    {title && <div className="font-semibold mb-1">{title}</div>}
                    <div className="text-sm">{children}</div>
                </div>
            </div>
        </div>
    );
}
