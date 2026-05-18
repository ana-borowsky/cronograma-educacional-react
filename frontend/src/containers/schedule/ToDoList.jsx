import { useState, useEffect, useMemo } from 'react'
import { TimeProgress } from "@/components/schedule/TimeProgress"

const DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']

const colorStyle = {
  yellow:'#eab308', blue:'#3b82f6', purple:'#a855f7',
  green:'#22c55e',  red:'#ef4444',  orange:'#f97316', pink:'#ec4899',
}

const typeBadge = {
  Prova:    'bg-blue-50 dark:bg-blue-950/40 text-blue-500 dark:text-blue-400',
  Trabalho: 'bg-green-50 dark:bg-green-950/40 text-green-600 dark:text-green-400',
}

const formatDateForAPI = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const formatWeekRange = (startDate) => {
  const end = new Date(startDate)
  end.setDate(end.getDate() + 6)
  const opts = { day: 'numeric', month: 'long' }
  return `${startDate.toLocaleDateString('pt-BR', opts)} – ${end.toLocaleDateString('pt-BR', opts)}`
}

const dueDateDayIndex = (dueDateRaw) => {
  const d = new Date(typeof dueDateRaw === 'string'
    ? dueDateRaw.includes('T') ? dueDateRaw : dueDateRaw + 'T12:00:00'
    : dueDateRaw)
  const js = d.getDay()
  return js === 0 ? 6 : js - 1
}

const TaskRow = ({ task, done, onToggle }) => (
  <div className={`flex items-start gap-2.5 py-2 transition ${done ? 'opacity-50' : ''}`}>
    <button
      onClick={() => onToggle(task)}
      className={`
        cursor-pointer mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0
        flex items-center justify-center transition
        ${done ? 'bg-muted border-muted' : 'border-border hover:border-foreground'}
      `}
    >
      {done && <span className="w-1.5 h-1.5 rounded-full bg-card" />}
    </button>

    <div className="flex-1 min-w-0">
      <p className={`text-sm font-medium truncate ${done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
        {task.name}
      </p>
      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
        <span className="text-xs text-muted-foreground">{task.disciplineName}</span>
        {task.type && (
          <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${typeBadge[task.type] || 'bg-muted text-muted-foreground'}`}>
            {task.type}
          </span>
        )}
      </div>
    </div>

    <span
      className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
      style={{ backgroundColor: colorStyle[task.color] || '#9ca3af' }}
    />
  </div>
)

const ToDoList = ({ weekStartDate }) => {
  const [tasks, setTasks] = useState([])
  const [done, setDone] = useState(new Set())
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!weekStartDate) return
    const fetchWeekTasks = async () => {
      setIsLoading(true)
      try {
        const apiDate = formatDateForAPI(weekStartDate)
        const res = await fetch(`http://localhost:8800/tasks/week/1?weekStartDate=${apiDate}`)
        if (res.ok) {
          const data = await res.json()
          setTasks(data)
          // Pre-mark tasks already completed
          setDone(new Set(data.filter(t => t.status === 'Concluído').map(t => t.idTask)))
        } else {
          setTasks([])
        }
      } catch {
        setTasks([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchWeekTasks()
  }, [weekStartDate])

  const handleToggle = async (task) => {
    const isDone = done.has(task.idTask)
    const newStatus = isDone ? 'Pendente' : 'Concluído'

    setDone(prev => {
      const next = new Set(prev)
      isDone ? next.delete(task.idTask) : next.add(task.idTask)
      return next
    })

    try {
      await fetch(`http://localhost:8800/tasks/${task.idTask}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
    } catch {
      setDone(prev => {
        const next = new Set(prev)
        isDone ? next.add(task.idTask) : next.delete(task.idTask)
        return next
      })
    }
  }

  const byDay = useMemo(() => {
    const map = Array.from({ length: 7 }, () => [])
    tasks.forEach(t => {
      const idx = dueDateDayIndex(t.dueDate)
      if (idx >= 0 && idx < 7) map[idx].push(t)
    })
    return map
  }, [tasks])

  const total = tasks.length
  const completedCount = done.size
  const progressPercent = total > 0 ? (completedCount / total) * 100 : 0
  const progressLabel = total > 0
    ? `${completedCount} de ${total} concluídas`
    : 'Nenhuma tarefa esta semana'

  return (
    <div className="w-1/3 flex flex-col gap-4 bg-card text-card-foreground border border-border rounded-xl shadow-sm p-6 overflow-y-auto">
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Semana</p>
        <p className="text-base font-bold text-foreground">
          {weekStartDate ? formatWeekRange(weekStartDate) : '—'}
        </p>
      </div>

      <TimeProgress progressValue={progressPercent} progressText={progressLabel} />

      {isLoading ? (
        <p className="text-sm text-muted-foreground text-center py-8">Carregando...</p>
      ) : total === 0 ? (
        <div className="flex flex-col items-center justify-center flex-grow py-10 gap-3">
          <img src="/assets/gatinho_balao_disciplinas.svg" style={{ width: '180px' }} alt="" />
          <p className="text-sm text-muted-foreground">Sem tarefas para esta semana</p>
        </div>
      ) : (
        <div className="space-y-5">
          {byDay.map((dayTasks, dayIndex) => {
            if (dayTasks.length === 0) return null
            return (
              <div key={dayIndex}>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                  {DAYS[dayIndex]}
                </p>
                <div className="divide-y divide-border">
                  {dayTasks.map(task => (
                    <TaskRow
                      key={task.idTask}
                      task={task}
                      done={done.has(task.idTask)}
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
