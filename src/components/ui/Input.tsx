import { cn } from '@/lib/utils/classnames'
import { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement>

export const Input = ({ className, ...props }: Props) => {
  return (
    <input
      className={cn(
        'border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-black',
        className,
      )}
      {...props}
    />
  )
}
