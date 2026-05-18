'use client'

import { Input } from "@/components/ui/input"

const DAYS = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"]
const DAY_SHORT = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]

const COLOR_OPTIONS = [
  { label: "Azul",     value: "blue",   tw: "bg-blue-500" },
  { label: "Verde",    value: "green",  tw: "bg-green-500" },
  { label: "Vermelho", value: "red",    tw: "bg-red-500" },
  { label: "Amarelo",  value: "yellow", tw: "bg-yellow-500" },
  { label: "Roxo",     value: "purple", tw: "bg-purple-500" },
  { label: "Laranja",  value: "orange", tw: "bg-orange-500" },
  { label: "Rosa",     value: "pink",   tw: "bg-pink-500" },
  { label: "Preto",    value: "black",  tw: "bg-gray-900" },
]

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
  </svg>
)

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
)

const Label = ({ children }) => (
  <label className="text-sm font-medium text-foreground">{children}</label>
)

const ScheduleRow = ({ schedule, index, onChange, onRemove, showRemove }) => {
  const set = (field, value) => onChange(index, { ...schedule, [field]: value })

  return (
    <div className="flex flex-col gap-2 p-3 rounded-xl bg-muted border border-border">
      {/* Day pills */}
      <div className="flex flex-wrap gap-1.5">
        {DAYS.map((day, i) => {
          const isSelected = schedule.day === day
          return (
            <button
              key={day}
              type="button"
              onClick={() => set("day", day)}
              className={`
                cursor-pointer px-2.5 py-1 rounded-full text-xs font-semibold border transition duration-150
                ${isSelected
                  ? 'bg-yellow-50 dark:bg-yellow-900/40 border-yellow-400 dark:border-yellow-600 text-yellow-700 dark:text-yellow-300'
                  : 'bg-card border-border text-muted-foreground hover:border-foreground/50 hover:bg-muted'
                }
              `}
            >
              {DAY_SHORT[i]}
            </button>
          )
        })}
      </div>

      {/* Time range + remove */}
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <Input
            type="time"
            step="60"
            value={schedule.startTime || ""}
            onChange={e => set("startTime", e.target.value)}
            required
          />
        </div>
        <span className="text-xs text-muted-foreground flex-shrink-0">até</span>
        <div className="flex-1">
          <Input
            type="time"
            step="60"
            value={schedule.endTime || ""}
            onChange={e => set("endTime", e.target.value)}
            required
          />
        </div>
        {showRemove && (
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="cursor-pointer text-muted-foreground/40 hover:text-red-400 transition flex-shrink-0 p-1"
            title="Remover horário"
          >
            <TrashIcon />
          </button>
        )}
      </div>
    </div>
  )
}

const DisciplineForm = ({ disciplineData, setDisciplineData }) => {
  const schedules = disciplineData.schedules || [{ day: "", startTime: "", endTime: "" }]

  const setField = (name, value) => setDisciplineData(prev => ({ ...prev, [name]: value }))

  const handleScheduleChange = (index, updated) => {
    const next = schedules.map((s, i) => i === index ? updated : s)
    setField("schedules", next)
  }

  const addSchedule = () => {
    setField("schedules", [...schedules, { day: "", startTime: "", endTime: "" }])
  }

  const removeSchedule = (index) => {
    setField("schedules", schedules.filter((_, i) => i !== index))
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setDisciplineData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="space-y-5">
      {/* Name */}
      <div className="space-y-1.5">
        <Label>Nome da disciplina</Label>
        <Input name="name" value={disciplineData.name} onChange={handleChange} required placeholder="Ex: Banco de Dados" />
      </div>

      {/* Classroom */}
      <div className="space-y-1.5">
        <Label>Sala / Local</Label>
        <Input name="classroom" value={disciplineData.classroom} onChange={handleChange} required placeholder="Ex: Sala 203" />
      </div>

      {/* Schedules */}
      <div className="space-y-2">
        <Label>Dias e horários</Label>
        <div className="space-y-2">
          {schedules.map((schedule, i) => (
            <ScheduleRow
              key={i}
              index={i}
              schedule={schedule}
              onChange={handleScheduleChange}
              onRemove={removeSchedule}
              showRemove={schedules.length > 1}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={addSchedule}
          className="cursor-pointer flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition mt-1"
        >
          <PlusIcon /> Adicionar outro dia
        </button>
      </div>

      {/* Difficulty */}
      <div className="space-y-1.5">
        <Label>Nível de dificuldade <span className="text-muted-foreground font-normal">(1 = fácil, 10 = difícil)</span></Label>
        <Input
          name="weight"
          type="number"
          value={disciplineData.weight}
          onChange={handleChange}
          required
          min="1"
          max="10"
          placeholder="Ex: 7"
        />
      </div>

      {/* Color swatches */}
      <div className="space-y-1.5">
        <Label>Cor da disciplina</Label>
        <div className="flex flex-wrap gap-2">
          {COLOR_OPTIONS.map(({ label, value, tw }) => {
            const isSelected = disciplineData.color === value
            return (
              <button
                key={value}
                type="button"
                title={label}
                onClick={() => setField("color", value)}
                className={`
                  cursor-pointer w-7 h-7 rounded-full ${tw} transition duration-150
                  ${isSelected ? 'ring-2 ring-offset-2 ring-foreground/40 scale-110' : 'opacity-60 hover:opacity-100'}
                `}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default DisciplineForm
