import type { ReactNode } from "react"

interface ContainerProps {
  children: ReactNode
  className?: string
}

export const Container = ({ children, className = "" }: ContainerProps) => {
  return (
    <div
      className={`bg-card text-card-foreground p-2 sm:p-6 border border-border rounded-xl shadow-sm transition-all duration-300 flex-shrink-0 ${className}`}
    >
      {children}
    </div>
  )
}