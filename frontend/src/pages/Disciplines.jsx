import { useState, useEffect, useMemo } from 'react'
import Layout from "../components/layout/Layout"
import Discipline from "../containers/discipline/Discipline"
import AddDisciplineModal from "../components/discipline/AddDisciplineModal"
import { useLoading } from "@/context/LoadingContext"

const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
)

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
)

const DAY_ABBRS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
const MONTH_ABBRS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

const formatDateKey = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const isSameDay = (a, b) => formatDateKey(a) === formatDateKey(b)

const colorDotMap = {
  yellow: 'bg-yellow-500',
  red: 'bg-red-500',
  green: 'bg-green-500',
  blue: 'bg-blue-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  pink: 'bg-pink-500',
  white: 'bg-gray-300',
  black: 'bg-gray-900',
}

const Disciplines = () => {
  const [isAddDisciplineModalOpen, setIsAddDisciplineModalOpen] = useState(false)
  const [disciplines, setDisciplines] = useState([])
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedProject, setSelectedProject] = useState('all')
  const { isLoading, setLoading } = useLoading()

  useEffect(() => {
    fetchDisciplines()
  }, [])

  const fetchDisciplines = async () => {
    const MIN_TIME = 1000
    setLoading(true)
    const start = Date.now()
    try {
      const response = await fetch('http://localhost:8800/discipline/1')
      if (!response.ok) throw new Error()
      const data = await response.json()
      setDisciplines(data)
    } catch (error) {
      console.error(error)
    } finally {
      const elapsed = Date.now() - start
      const remaining = MIN_TIME - elapsed
      if (remaining > 0) {
        setTimeout(() => setLoading(false), remaining)
      } else {
        setLoading(false)
      }
    }
  }

  const projects = useMemo(() => {
    const seen = new Map()
    disciplines.forEach(d => {
      if (d.project && !seen.has(d.project)) {
        seen.set(d.project, d.color)
      }
    })
    return Array.from(seen.entries()).map(([name, color]) => ({ name, color }))
  }, [disciplines])

  const filteredDisciplines = useMemo(() => {
    if (selectedProject === 'all') return disciplines
    return disciplines.filter(d => d.project === selectedProject)
  }, [disciplines, selectedProject])

  const visibleDates = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      const d = new Date(selectedDate)
      d.setDate(d.getDate() - 2 + i)
      return d
    })
  }, [selectedDate])

  const handlePrevDay = () => {
    setSelectedDate(prev => {
      const d = new Date(prev)
      d.setDate(d.getDate() - 1)
      return d
    })
  }

  const handleNextDay = () => {
    setSelectedDate(prev => {
      const d = new Date(prev)
      d.setDate(d.getDate() + 1)
      return d
    })
  }

  const today = new Date()

  return (
    <Layout>
      {/* Date Carousel */}
      <div className="w-full bg-white border-b border-gray-200 py-4 px-6">
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handlePrevDay}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition"
            aria-label="Dia anterior"
          >
            <ChevronLeftIcon />
          </button>

          <div className="flex items-center gap-1">
            {visibleDates.map((date, i) => {
              const isSelected = isSameDay(date, selectedDate)
              return (
                <button
                  key={i}
                  onClick={() => setSelectedDate(new Date(date))}
                  className={`
                    flex flex-col items-center px-4 py-2 rounded-xl transition duration-200 min-w-[64px]
                    ${isSelected
                      ? 'border-2 border-yellow-500'
                      : 'border-2 border-transparent text-gray-400 hover:bg-gray-50'
                    }
                  `}
                >
                  <span className={`text-xs font-medium uppercase tracking-wide ${isSelected ? 'text-yellow-600' : 'text-gray-400'}`}>
                    {DAY_ABBRS[date.getDay()]}
                  </span>
                  <span className={`text-2xl font-bold leading-tight ${isSelected ? 'text-yellow-600' : 'text-gray-700'}`}>
                    {date.getDate()}
                  </span>
                  <span className={`text-xs ${isSelected ? 'text-yellow-500' : 'text-gray-400'}`}>
                    {MONTH_ABBRS[date.getMonth()]}
                  </span>
                  <div className="flex gap-0.5 mt-1 h-2">
                    {isSelected && (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                      </>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          <button
            onClick={handleNextDay}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition"
            aria-label="Próximo dia"
          >
            <ChevronRightIcon />
          </button>

          <button
            onClick={() => setSelectedDate(new Date())}
            className="ml-2 px-4 py-1.5 text-sm font-medium border border-gray-300 rounded-full text-gray-600 hover:bg-gray-50 transition"
          >
            Hoje
          </button>
        </div>
      </div>

      {/* Project Filters */}
      <div className="w-full bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mr-1">Filtrar</span>
          <button
            onClick={() => setSelectedProject('all')}
            className={`
              px-3 py-1 text-sm font-medium rounded-full border transition duration-200
              ${selectedProject === 'all'
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            Todos os projetos
          </button>
          {projects.map(({ name, color }) => (
            <button
              key={name}
              onClick={() => setSelectedProject(selectedProject === name ? 'all' : name)}
              className={`
                flex items-center gap-1.5 px-3 py-1 text-sm font-medium rounded-full border transition duration-200
                ${selectedProject === name
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                }
              `}
            >
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${colorDotMap[color] || 'bg-gray-400'}`}></span>
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Discipline Columns */}
      <div className="flex-grow w-full overflow-x-auto">
        <div className="inline-flex min-w-full justify-center gap-4 p-6 pb-28 items-start">
          {isLoading ? (
            <p className="text-neutral-400 mx-auto mt-20">Carregando disciplinas...</p>
          ) : filteredDisciplines.length === 0 ? (
            <div className="flex flex-col items-center justify-center w-full py-20 gap-4">
              <img
                src="/assets/gatinho_balao.svg"
                style={{ width: '250px', height: 'auto' }}
                alt="Sem disciplinas"
              />
              <p className="text-gray-400 text-sm">
                {disciplines.length === 0
                  ? 'Nenhuma disciplina cadastrada. Clique em + para adicionar!'
                  : 'Nenhuma disciplina neste projeto.'}
              </p>
            </div>
          ) : (
            filteredDisciplines.map((discipline) => (
              <Discipline
                key={discipline.idDiscipline}
                disciplineData={discipline}
                onRefresh={fetchDisciplines}
                selectedDate={formatDateKey(selectedDate)}
              />
            ))
          )}
        </div>
      </div>

      {/* Floating Add Button — centered */}
      <button
        onClick={() => setIsAddDisciplineModalOpen(true)}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 w-14 h-14 bg-yellow-500 hover:bg-yellow-600 text-yellow-900 rounded-full shadow-xl flex items-center justify-center transition duration-200 hover:scale-105 z-20"
        aria-label="Adicionar disciplina"
      >
        <PlusIcon />
      </button>

      {isAddDisciplineModalOpen && (
        <AddDisciplineModal
          idUser={1}
          onClose={() => setIsAddDisciplineModalOpen(false)}
          onRefresh={fetchDisciplines}
        />
      )}
    </Layout>
  )
}

export default Disciplines
