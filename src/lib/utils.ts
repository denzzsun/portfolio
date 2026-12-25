import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...classes: ClassValue[]) => twMerge(clsx(classes))
export const media = (file: string) => `./media/${file}`
export const wrap = 'mx-auto max-w-[1240px] px-4 md:px-6'
