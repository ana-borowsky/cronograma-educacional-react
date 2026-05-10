'use client'

import { Input } from "@/components/ui/input"

const DAYS = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"]
const DAY_SHORT = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]

const COLOR_OPTIONS = [
  { label: "Azul",    value: "blue",   tw: "bg-blue-500" },
  { label: "Verde",   value: "green",  tw: "bg-green-500" },
  { label: "Vermelho",value: "red",    tw: "bg-red-500" },
  { label: "Amarelo", value: "yellow", tw: "bg-yellow-500" },
  { label: "Roxo",    value: "purple", tw: "bg-purple-500" },
  { label: "Laranja", value: "orange", tw: "bg-orange-500" },
  { label: "Rosa",    value: "pink",   tw: "bg-pink-500" },
  { label: "Preto",   value: "black",  tw: "bg-gray-900" },
]

const Label = ({ children }) => (
  <label className="text-sm font-medium text-gray-600">{children}</label>
)

const DisciplineForm = ({ disciplineData, setDisciplineData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target
    setDisciplineData(prev => ({ ...prev, [name]: value }))
  }

  const setField = (name, value) => setDisciplineData(prev => ({ ...prev, [name]: value }))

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

      {/* Day pills */}
      <div className="space-y-1.5">
        <Label>Dia da aula</Label>
        <div className="flex flex-wrap gap-1.5">
          {DAYS.map((day, i) => {
            const isSelected = disciplineData.day === day
            return (
              <button
                key={day}
                type="button"
                onClick={() => setField("day", day)}
                className={`
                  cursor-pointer px-3 py-1.5 rounded-full text-xs font-semibold border transition duration-150
                  ${isSelected
                    ? 'bg-yellow-50 border-yellow-400 text-yellow-700'
                    : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50'
                  }
                `}
              >
                {DAY_SHORT[i]}
              </button>
            )
          })}
        </div>
      </div>

      {/* Time */}
      <div className="flex gap-3">
        <div className="space-y-1.5 flex-1">
          <Label>Início</Label>
          <Input name="startTime" type="time" step="60" value={disciplineData.startTime} onChange={handleChange} required />
        </div>
        <div className="space-y-1.5 flex-1">
          <Label>Fim</Label>
          <Input name="endTime" type="time" step="60" value={disciplineData.endTime} onChange={handleChange} required />
        </div>
      </div>

      {/* Difficulty */}
      <div className="space-y-1.5">
        <Label>Nível de dificuldade <span className="text-gray-400 font-normal">(1 = fácil, 10 = muito difícil)</span></Label>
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
                  ${isSelected ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'opacity-70 hover:opacity-100'}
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
