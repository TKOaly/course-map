import { create } from '@kodingdotninja/use-tailwind-breakpoint'

/**
 * Tailwind's default breakpoints (`--breakpoint-*` in tailwindcss/theme.css).
 * Tailwind CSS v4 no longer exposes resolveConfig() to read them at runtime.
 */
const screens = {
    sm: '40rem',
    md: '48rem',
    lg: '64rem',
    xl: '80rem',
    '2xl': '96rem',
}

export const { useBreakpoint } = create(screens)
