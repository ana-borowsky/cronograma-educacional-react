import { DisciplineTitle } from "@/components/discipline/DisciplineTitle"
import { WorkFormModal } from "@/components/discipline/WorkFormModal"
import { DisciplineFormModal } from "@/components/discipline/EditDisciplineModal"
import { useState, useEffect, useMemo } from 'react'

const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6.3 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
  </svg>
)

const taskTypeConfig = {
  Trabalho: { borderClass: 'border-l-green-500', dotClass: 'bg-green-500' },
  Prova: { borderClass: 'border-l-blue-500', dotClass: 'bg-blue-500' },
}

const getTodayStr = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const formatShortDate = (dateStr) => {
  if (!dateStr) return null
  const d = new Date(dateStr.includes('T') ? dateStr : dateStr + 'T12:00:00')
  return d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })
}

const formatHours = (raw) => {
  if (!raw) return null
  const h = raw.toString().replace(/:00:00$/, '').replace(/:00$/, '')
  return `${h}h`
}

const TaskCard = ({ task, onEdit, onStatusChange }) => {
  const [isCompleted, setIsCompleted] = useState(task.status === 'Concluído')
  const [isHovered, setIsHovered] = useState(false)
  const config = taskTypeConfig[task.type] || taskTypeConfig.Trabalho
  const taskDateStr = task.dueDate?.split('T')[0]
  const todayStr = getTodayStr()
  const isOverdue = taskDateStr && taskDateStr < todayStr && !isCompleted
  const hours = formatHours(task.estimatedHours)

  useEffect(() => {
    setIsCompleted(task.status === 'Concluído')
  }, [task.status])

  const handleCheck = () => {
    const next = !isCompleted
    setIsCompleted(next)
    onStatusChange(task.idTask, next ? 'Concluído' : 'Pendente')
  }

  return (
    <div
      className={`
        bg-white rounded-lg border border-gray-100 border-l-4 ${config.borderClass}
        shadow-sm p-3 transition duration-200 hover:shadow-md
        ${isCompleted ? 'opacity-60' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-2">
        <button
          onClick={handleCheck}
          className={`
            cursor-pointer mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition
            ${isCompleted ? 'bg-gray-300 border-gray-300' : 'border-gray-300 hover:border-gray-500'}
          `}
        >
          {isCompleted && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium truncate ${isCompleted ? 'line-through text-gray-400' : 'text-gray-700'}`}>
            {task.name}
          </p>

          {/* Info row */}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {hours && (
              <span className="text-xs text-gray-400">{hours}</span>
            )}

            {task.weight && (
              <>
                <span className="text-xs text-gray-300">·</span>
                <span className="text-xs text-gray-400">Dif. {task.weight}</span>
              </>
            )}

            {(task.dueDate || isOverdue) && (
              <span className="text-xs text-gray-300">·</span>
            )}
            {isOverdue ? (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-red-50 text-red-400 text-xs">
                Atrasado · {formatShortDate(task.dueDate)}
              </span>
            ) : task.dueDate ? (
              <span className="text-xs text-gray-400">{formatShortDate(task.dueDate)}</span>
            ) : null}
          </div>
        </div>

        <button
          onClick={() => onEdit(task)}
          className={`cursor-pointer text-gray-300 hover:text-yellow-500 transition flex-shrink-0 p-0.5 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          title="Editar"
        >
          <PencilIcon />
        </button>
      </div>
    </div>
  )
}

const Discipline = ({ disciplineData, onRefresh, selectedDate }) => {
  const [isWorkModalOpen, setIsWorkModalOpen] = useState(false)
  const [isDisciplineModalOpen, setIsDisciplineModalOpen] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [allTasks, setAllTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingTask, setEditingTask] = useState(null)
  const [modalType, setModalType] = useState('Trabalho')
  const [selectedIdTask, setSelectedIdTask] = useState(null)

  const { name, color, project, classroom, day, startTime, endTime, weight, idDiscipline } = disciplineData

  const fetchTasks = async () => {
    try {
      const response = await fetch(`http://localhost:8800/tasks/all/${idDiscipline}`)
      if (!response.ok) throw new Error('Falha ao buscar tarefas')
      const data = await response.json()
      setAllTasks(data)
    } catch (error) {
      console.error('Erro buscando tarefas:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [idDiscipline])

  const filteredTasks = useMemo(() => {
    if (!selectedDate) return allTasks
    const todayStr = getTodayStr()
    return allTasks.filter(task => {
      const taskDate = task.dueDate?.split('T')[0]
      if (taskDate === selectedDate) return true
      if (selectedDate === todayStr && taskDate && taskDate < todayStr && task.status !== 'Concluído') return true
      return false
    })
  }, [allTasks, selectedDate])

  const handleStatusChange = async (idTask, newStatus) => {
    try {
      const response = await fetch(`http://localhost:8800/tasks/${idTask}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (!response.ok) throw new Error('Erro ao atualizar status')
      setAllTasks(prev => prev.map(t => t.idTask === idTask ? { ...t, status: newStatus } : t))
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
    }
  }

  const handleOpenModal = (type, task = null) => {
    setModalType(type)
    setEditingTask(task)
    setSelectedIdTask(task ? task.idTask : null)
    setIsWorkModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsWorkModalOpen(false)
    setEditingTask(null)
    setSelectedIdTask(null)
    fetchTasks()
  }

  return (
    <div className="w-72 flex-shrink-0 flex flex-col rounded-xl bg-gray-50 border border-gray-200">
      {/* Column Header */}
      <div
        className="relative px-4 pt-4 pb-3 bg-white border-b border-gray-100 cursor-pointer group rounded-t-xl"
        onClick={() => setIsDisciplineModalOpen(true)}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <DisciplineTitle
          title={name}
          color={color}
          project={project}
          weight={weight}
          classroom={classroom}
          day={day}
          startTime={startTime}
          endTime={endTime}
        />

        <div
          className={`absolute top-3 right-3 p-1.5 bg-neutral-100 rounded transition-opacity duration-200 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
        >
          <PencilIcon />
        </div>
      </div>

      {/* Subheader: count + add buttons */}
      <div className="px-4 py-2 flex items-center justify-between bg-white border-b border-gray-100">
        <span className="text-xs text-gray-400 font-medium">
          {filteredTasks.length} atividade{filteredTasks.length !== 1 ? 's' : ''}
        </span>
        <div className="flex gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); handleOpenModal('Trabalho') }}
            className="cursor-pointer text-xs text-gray-400 hover:text-green-600 font-medium transition"
            title="Adicionar trabalho"
          >
            + Trabalho
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleOpenModal('Prova') }}
            className="cursor-pointer text-xs text-gray-400 hover:text-blue-600 font-medium transition"
            title="Adicionar prova"
          >
            + Prova
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 px-3 py-3 space-y-2">
        {loading ? (
          <p className="text-center text-xs text-gray-400 py-6">Carregando...</p>
        ) : filteredTasks.length === 0 ? (
          <p className="text-center text-xs text-gray-400 py-10">Sem atividades para este dia</p>
        ) : (
          filteredTasks.map(task => (
            <TaskCard
              key={task.idTask}
              task={task}
              onEdit={(t) => handleOpenModal(t.type, t)}
              onStatusChange={handleStatusChange}
            />
          ))
        )}
      </div>

      <WorkFormModal
        isOpen={isWorkModalOpen}
        onClose={handleCloseModal}
        idDiscipline={idDiscipline}
        editData={editingTask ? { ...editingTask, id: selectedIdTask } : null}
        type={modalType}
        onRefresh={onRefresh}
      />

      <DisciplineFormModal
        isOpen={isDisciplineModalOpen}
        onClose={() => setIsDisciplineModalOpen(false)}
        onRefresh={onRefresh}
        disciplineData={disciplineData}
      />
    </div>
  )
}

export default Discipline
