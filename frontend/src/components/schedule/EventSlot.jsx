import { getGridRow } from "@/components/schedule/ScheduleData.jsx"
import { cn } from "@/lib/utils"

const colorMap = {
  yellow: "bg-yellow-500/80 hover:bg-yellow-500 border-yellow-600",
  blue:   "bg-blue-500/80   hover:bg-blue-500   border-blue-600",
  purple: "bg-purple-500/80 hover:bg-purple-500 border-purple-600",
  green:  "bg-green-500/80  hover:bg-green-500  border-green-600",
  red:    "bg-red-500/80    hover:bg-red-500    border-red-600",
  orange: "bg-orange-500/80 hover:bg-orange-500 border-orange-600",
  pink:   "bg-pink-500/80   hover:bg-pink-500   border-pink-600",
}

export const EventSlot = ({ event, isVisible, onEventClick }) => {
  const colorClass = colorMap[event.color] || "bg-neutral-400/80 hover:bg-neutral-500 border-neutral-500"

  return (
    <div
      className={cn(
        "event text-white rounded-md text-xs font-medium m-0.5 z-20 overflow-hidden transition-opacity duration-300 px-2 py-1",
        "cursor-pointer select-none border-l-2",
        colorClass,
        isVisible ? "opacity-100" : "opacity-0"
      )}
      style={{
        gridColumn:    event.dayIndex + 2,
        gridRowStart:  getGridRow(event.startHour),
        gridRowEnd:    getGridRow(event.endHour === 24 ? 24 : event.endHour),
        pointerEvents: isVisible ? "auto" : "none",
      }}
      onClick={() => isVisible && onEventClick?.(event)}
      title={event.text}
    >
      <span className="truncate block font-semibold">{event.text}</span>
      {event.disciplineName && (
        <span className="truncate block opacity-80 text-[10px]">{event.disciplineName}</span>
      )}
    </div>
  )
}
