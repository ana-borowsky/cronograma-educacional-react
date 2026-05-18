import { cn, truncateText } from "@/lib/utils"

const colorMap = {
  yellow: "bg-yellow-500",
  red: "bg-red-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  orange: "bg-orange-500",
  pink: "bg-pink-500",
  white: "bg-gray-200",
  black: "bg-gray-900",
}

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-3.5 h-3.5 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
  </svg>
)

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-3.5 h-3.5 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

const BuildingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-3.5 h-3.5 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
  </svg>
)

const SignalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-3.5 h-3.5 flex-shrink-0">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
)

const DAY_SHORT = {
  "Segunda-feira": "Seg", "Terça-feira": "Ter", "Quarta-feira": "Qua",
  "Quinta-feira": "Qui", "Sexta-feira": "Sex", "Sábado": "Sáb", "Domingo": "Dom",
}

const formatTime = (t) => {
  if (!t) return null
  if (typeof t === "string") return t.slice(0, 5)
  return t
}

export function DisciplineTitle({ title, project, weight, color, classroom, schedules = [] }) {
  const colorClass = colorMap[color] || "bg-neutral-400"

  return (
    <div className="w-full space-y-2">
      {/* Name row */}
      <div className="flex items-center gap-2.5">
        <span className={cn("w-3 h-3 rounded-full flex-shrink-0", colorClass)} />
        <h2 className="text-base font-bold text-foreground truncate flex-1">
          {title || "Sem nome"}
        </h2>
      </div>

      {/* Project badge */}
      {project && (
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-muted-foreground truncate">{project}</span>
        </div>
      )}

      {/* Info rows */}
      <div className="flex flex-col gap-1 text-xs text-muted-foreground">
        {schedules.map((s, i) => (
          <span key={i} className="flex items-center gap-1 flex-wrap">
            <CalendarIcon />
            <span>{DAY_SHORT[s.day] || s.day}</span>
            {(s.startTime || s.endTime) && (
              <>
                <ClockIcon />
                <span>{formatTime(s.startTime)}{s.endTime ? ` – ${formatTime(s.endTime)}` : ''}</span>
              </>
            )}
          </span>
        ))}

        {(classroom || weight) && (
          <div className="flex items-center gap-3 flex-wrap">
            {classroom && (
              <span className="flex items-center gap-1">
                <BuildingIcon />
                {truncateText(classroom, 12)}
              </span>
            )}
            {weight && (
              <span className="flex items-center gap-1">
                <SignalIcon />
                Dificuldade {weight}/10
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
