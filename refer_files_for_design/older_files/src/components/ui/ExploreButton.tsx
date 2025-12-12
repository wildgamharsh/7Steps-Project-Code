import React from 'react'
import { cn } from "@/lib/utils"

interface ExploreButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string
}

export function ExploreButton({ className, ...props }: ExploreButtonProps) {
    return (
        <button
            className={cn(
                "group relative flex items-center justify-center min-w-[140px] p-[3px] rounded-[80px] border-0",
                "bg-[linear-gradient(144deg,#46162e,#ba3c7b_50%,#8c2d5c)]",
                "shadow-[0_15px_30px_-5px_rgba(151,65,252,0.2)]",
                "transition-all duration-300 active:scale-90 cursor-pointer overflow-hidden box-border select-none touch-manipulation",
                className
            )}
            {...props}
        >
            <span className={cn(
                "flex items-center justify-center w-full h-full px-6 py-4 rounded-[80px]",
                "bg-white text-[#ba3c7b] text-lg font-medium leading-none whitespace-nowrap",
                "transition-all duration-300",
                "group-hover:bg-transparent group-hover:text-white"
            )}>
                Explore &rarr;
            </span>
        </button>
    )
}
