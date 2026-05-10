import type { ReactNode } from "react"

interface ContainerProps {
  children: ReactNode
  className?: string
}

export const Container = ({ children, className = "" }: ContainerProps) => {
  return (
    <div
      className={`bg-white p-2 sm:p-6 border border-gray-200 rounded-xl shadow-sm transition-all duration-300 flex-shrink-0 ${className}`}
    >
      {children}
    </div>
  )
}