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

const StarIcon = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3"
    fill={filled ? "currentColor" : "none"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.499z" />
  </svg>
)

const DifficultyBadge = ({ weight }) => {
  const level = Number(weight)
  if (!level || isNaN(level)) return null

  const color =
    level <= 3 ? 'text-green-500' :
    level <= 6 ? 'text-yellow-500' :
    'text-red-500'

  return (
    <span className={`flex items-center gap-0.5 text-xs font-semibold ${color}`} title={`Dificuldade: ${level}/10`}>
      <StarIcon filled />
      {level}/10
    </span>
  )
}

export function DisciplineTitle({ title, project, weight, color, classroom, day, startTime, endTime }) {
  const colorClass = colorMap[color] || "bg-neutral-400"

  return (
    <div className="w-full space-y-2">
      {/* Name row */}
      <div className="flex items-center gap-2.5">
        <span className={cn("w-3 h-3 rounded-full flex-shrink-0", colorClass)} />
        <h2 className="text-base font-bold text-gray-800 truncate flex-1">
          {title || "Sem nome"}
        </h2>
        {weight && <DifficultyBadge weight={weight} />}
      </div>

      {/* Project badge */}
      {project && (
        <div className="flex items-center gap-1.5">
          <span className={cn("w-2 h-2 rounded-full flex-shrink-0", colorClass)} />
          <span className="text-xs font-medium text-gray-500 truncate">{project}</span>
        </div>
      )}

      {/* Class info row */}
      {(day || startTime || classroom) && (
        <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
          {day && (
            <span className="flex items-center gap-1">
              <CalendarIcon />
              {truncateText(day, 15)}
            </span>
          )}
          {(startTime || endTime) && (
            <span className="flex items-center gap-1">
              <ClockIcon />
              {startTime || '—'}{endTime ? ` – ${endTime}` : ''}
            </span>
          )}
          {classroom && (
            <span className="flex items-center gap-1">
              <BuildingIcon />
              {truncateText(classroom, 12)}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
