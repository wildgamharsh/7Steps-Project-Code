import { cn } from "@/lib/utils"

interface LoaderProps {
    className?: string
    size?: "sm" | "md" | "lg"
}

export function Loader({ className, size = "md" }: LoaderProps) {
    const sizeClasses = {
        sm: "w-6",
        md: "w-12",
        lg: "w-16"
    }

    return (
        <div className={cn("loader", sizeClasses[size], className)}></div>
    )
}

export function PageLoader() {
    return (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
            <Loader size="lg" />
        </div>
    )
}
