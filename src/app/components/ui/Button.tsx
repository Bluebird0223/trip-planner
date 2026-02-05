import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../../lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366f1] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:-translate-y-0.5",
                destructive: "bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]",
                outline: "border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20",
                secondary: "bg-white/10 text-white hover:bg-white/20",
                ghost: "hover:bg-white/10 hover:text-white",
                link: "text-[#a855f7] underline-offset-4 hover:underline",
                gradient: "bg-gradient-to-r from-[#6366f1] via-[#a855f7] to-[#ec4899] text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:-translate-y-0.5",
            },
            size: {
                default: "h-11 px-6 py-2",
                sm: "h-9 rounded-lg px-4",
                lg: "h-12 rounded-xl px-8 text-base",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
