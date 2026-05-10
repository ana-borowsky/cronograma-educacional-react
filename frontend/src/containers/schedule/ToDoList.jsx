import { useState, useEffect, useMemo } from 'react'
import { TimeProgress } from "@/components/schedule/TimeProgress"

const DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']

const formatDateForAPI = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const formatWeekRange = (startDate) => {
  const end = new Date(startDate)
  end.setDate(end.getDate() + 6)
  const opts = { day: 'numeric', month: 'short' }
  return `${startDate.toLocaleDateString('pt-BR', opts)} – ${end.toLocaleDateString('pt-BR', opts)}`
}

const pad = (n) => String(n).padStart(2, '0')

const typeBadge = {
  Prova:    'bg-blue-50 text-blue-500',
  Trabalho: 'bg-green-50 text-green-600',
}

const TaskRow = ({ event, onToggle, done }) => (
  <div className={`flex items-start gap-2.5 py-2 transition ${done ? 'opacity-50' : ''}`}>
    <button
      onClick={() => onToggle(event)}
      className={`
        cursor-pointer mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition
        ${done ? 'bg-gray-300 border-gray-300' : 'border-gray-300 hover:border-gray-500'}
      `}
    >
      {done && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
    </button>

    <div className="flex-1 min-w-0">
      <p className={`text-sm font-medium truncate ${done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
        {event.text}
      </p>
      <div className="flex items-center gap-2 mt-0.5">
        <span className="text-xs text-gray-400">
          {pad(event.startHour)}:00 – {pad(event.endHour)}:00
        </span>
        {event.taskType && (
          <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${typeBadge[event.taskType] || 'bg-gray-50 text-gray-400'}`}>
            {event.taskType}
          </span>
        )}
      </div>
    </div>

    {/* discipline color dot */}
    <span className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{
      backgroundColor: {
        yellow:'#eab308', blue:'#3b82f6', purple:'#a855f7',
        green:'#22c55e', red:'#ef4444', orange:'#f97316',
        pink:'#ec4899',
      }[event.color] || '#9ca3af'
    }} />
  </div>
)

const ToDoList = ({ weekStartDate }) => {
  const [events, setEvents] = useState([])
  const [done, setDone] = useState(new Set())
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!weekStartDate) return
    const fetchWeekTasks = async () => {
      setIsLoading(true)
      try {
        const apiDate = formatDateForAPI(weekStartDate)
        const res = await fetch(`http://localhost:8800/schedules/weekSchedule/1?weekStartDate=${apiDate}`)
        if (res.ok) {
          setEvents(await res.json())
          setDone(new Set())
        } else {
          setEvents([])
        }
      } catch {
        setEvents([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchWeekTasks()
  }, [weekStartDate])

  const handleToggle = async (event) => {
    const isDone = done.has(event.idPlanning)
    const newStatus = isDone ? 'Pendente' : 'Concluído'

    setDone(prev => {
      const next = new Set(prev)
      isDone ? next.delete(event.idPlanning) : next.add(event.idPlanning)
      return next
    })

    try {
      await fetch(`http://localhost:8800/tasks/${event.idTask}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
    } catch {
      // revert on error
      setDone(prev => {
        const next = new Set(prev)
        isDone ? next.add(event.idPlanning) : next.delete(event.idPlanning)
        return next
      })
    }
  }

  // Group events by dayIndex
  const byDay = useMemo(() => {
    const map = Array.from({ length: 7 }, () => [])
    events.forEach(e => { if (e.dayIndex >= 0 && e.dayIndex < 7) map[e.dayIndex].push(e) })
    return map
  }, [events])

  const total = events.length
  const completedCount = done.size
  const progressPercent = total > 0 ? (completedCount / total) * 100 : 0
  const progressLabel = total > 0
    ? `${completedCount} de ${total} concluídas`
    : 'Nenhuma tarefa esta semana'

  return (
    <div className="w-1/3 flex flex-col gap-4 bg-white border border-gray-200 rounded-xl shadow-sm p-6 overflow-y-auto">
      {/* Week header */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Semana</p>
        <p className="text-base font-bold text-gray-800">
          {weekStartDate ? formatWeekRange(weekStartDate) : '—'}
        </p>
      </div>

      <TimeProgress progressValue={progressPercent} progressText={progressLabel} />

      {isLoading ? (
        <p className="text-sm text-gray-400 text-center py-8">Carregando...</p>
      ) : total === 0 ? (
        <div className="flex flex-col items-center justify-center flex-grow py-10 gap-3">
          <img src="/assets/gatinho_balao_disciplinas.svg" style={{ width: '180px' }} alt="" />
          <p className="text-sm text-gray-400">Sem tarefas para esta semana</p>
        </div>
      ) : (
        <div className="space-y-5">
          {byDay.map((dayEvents, dayIndex) => {
            if (dayEvents.length === 0) return null
            return (
              <div key={dayIndex}>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  {DAYS[dayIndex]}
                </p>
                <div className="divide-y divide-gray-100">
                  {dayEvents.map((event, i) => (
                    <TaskRow
                      key={`${event.idPlanning}-${i}`}
                      event={event}
                      done={done.has(event.idPlanning)}
                      onToggle={handleToggle}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ToDoList
