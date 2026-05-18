'use client'

import { useState, useEffect, useImperativeHandle, forwardRef, useRef } from "react"
import { Button } from "@/components/ui/button"
import DisciplineFormComponent from "@/components/discipline/DisciplineForm"
import { createDiscipline, editDiscipline, deleteDiscipline } from "@/lib/api/discipline"
import { formatTimeForBackend } from "@/lib/utils"

const formatTimeForInput = (time) => {
  if (!time) return ""
  return typeof time === "string" && time.length === 8 ? time.slice(0, 5) : time
}

const buildInitialSchedules = (disciplineData) => {
  if (Array.isArray(disciplineData?.schedules) && disciplineData.schedules.length > 0) {
    return disciplineData.schedules.map(s => ({
      idDisciplineSchedule: s.idDisciplineSchedule,
      day: s.day || "",
      startTime: formatTimeForInput(s.startTime),
      endTime: formatTimeForInput(s.endTime),
    }))
  }
  if (disciplineData?.day) {
    return [{ day: disciplineData.day, startTime: formatTimeForInput(disciplineData.startTime), endTime: formatTimeForInput(disciplineData.endTime) }]
  }
  return [{ day: "", startTime: "", endTime: "" }]
}

export const DisciplineForm = forwardRef(function DisciplineForm(
  { disciplineData, idUser = 1, selectedProject = "", onCancel, onRefresh, hideButtons = false },
  ref
) {
  const isEditing = !!disciplineData
  const formEl = useRef(null)

  const [formData, setFormData] = useState({
    name: disciplineData?.name || "",
    project: disciplineData?.project || selectedProject || "",
    classroom: disciplineData?.classroom || "",
    schedules: buildInitialSchedules(disciplineData),
    weight: disciplineData?.weight || "",
    color: disciplineData?.color || "blue",
  })

  useEffect(() => {
    if (selectedProject && selectedProject !== formData.project) {
      setFormData(prev => ({ ...prev, project: selectedProject }))
    }
  }, [selectedProject])

  const buildPayload = () => ({
    name: formData.name,
    color: formData.color,
    project: formData.project || selectedProject,
    classroom: formData.classroom,
    weight: formData.weight,
    schedules: formData.schedules.map(s => ({
      day: s.day,
      startTime: formatTimeForBackend(s.startTime),
      endTime: formatTimeForBackend(s.endTime),
    })),
    idUser,
    ...(isEditing && { idDiscipline: disciplineData.idDiscipline }),
  })

  const handleSubmit = async (e) => {
    e?.preventDefault()
    const saveDiscipline = isEditing ? editDiscipline : createDiscipline
    try {
      const response = await saveDiscipline(buildPayload())
      if (!response.ok) throw new Error("Erro ao salvar a disciplina.")
      onRefresh?.()
      onCancel?.()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDelete = async () => {
    if (!disciplineData?.idDiscipline) return alert("ID da disciplina não encontrado.")
    if (!confirm("Tem certeza que deseja excluir esta disciplina?")) return
    try {
      const response = await deleteDiscipline(disciplineData.idDiscipline)
      if (!response.ok) throw new Error("Erro ao excluir a disciplina.")
      onRefresh?.()
      onCancel?.()
    } catch (err) {
      alert(err.message)
    }
  }

  // Expose submit and delete to parent via ref
  useImperativeHandle(ref, () => ({
    requestSubmit: () => formEl.current?.requestSubmit(),
    requestDelete: handleDelete,
  }))

  return (
    <form ref={formEl} onSubmit={handleSubmit} className="space-y-4">
      <DisciplineFormComponent disciplineData={formData} setDisciplineData={setFormData} />

      {!hideButtons && (
        isEditing ? (
          <div className="flex gap-3 pt-3">
            <Button type="button" variant="destructive" className="flex-1" onClick={handleDelete}>
              Excluir
            </Button>
            <Button type="submit" variant="yellow-primary" className="flex-1">
              Salvar
            </Button>
          </div>
        ) : (
          <Button type="submit" className="w-full" variant="yellow-primary">
            Adicionar disciplina
          </Button>
        )
      )}
    </form>
  )
})
