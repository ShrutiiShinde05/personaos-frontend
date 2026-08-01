import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-2xl border border-transparent text-sm font-semibold whitespace-nowrap transition-all duration-300 outline-none select-none focus-visible:ring-4 focus-visible:ring-purple-500/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 overflow-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] bg-[length:200%_auto] text-white shadow-lg shadow-purple-600/30 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] hover:bg-right hover:scale-[1.02]',
        outline:
          'border-white/10 bg-white/[0.03] text-slate-200 backdrop-blur-xl hover:border-purple-500/40 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.25)]',
        secondary:
          'bg-white/10 text-white hover:bg-white/20 backdrop-blur-md hover:scale-[1.02]',
        ghost:
          'text-slate-400 hover:bg-white/[0.06] hover:text-white',
        destructive:
          'bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20',
        link: 'text-purple-400 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 gap-2 px-5 py-2.5',
        xs: 'h-8 gap-1 rounded-xl px-3 text-xs',
        sm: 'h-9 gap-1.5 rounded-xl px-4 text-xs',
        lg: 'h-12 gap-2.5 rounded-2xl px-7 text-base font-semibold',
        icon: 'size-10 rounded-2xl',
        'icon-xs': 'size-7 rounded-xl',
        'icon-sm': 'size-8 rounded-xl',
        'icon-lg': 'size-12 rounded-2xl',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
