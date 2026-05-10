'use client'

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ModalShell } from "@/components/ui/modal-shell"

export const WorkFormModal = ({ isOpen, onClose, idDiscipline, editData, type, onRefresh }) => {
  const isEditMode = !!editData

  const [formData, setFormData] = useState({
    name: "",
    estimatedHours: "",
    dueDate: "",
    weight: "",
  })

  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.name || "",
        estimatedHours: editData.estimatedHours
          ? editData.estimatedHours.replace(":00:00", "")
          : "",
        dueDate: editData.dueDate ? editData.dueDate.split("T")[0] : "",
        weight: editData.weight || "",
      })
    } else {
      setFormData({ name: "", estimatedHours: "", dueDate: "", weight: "" })
    }
  }, [editData, isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const body = {
        idTask: editData?.id,
        name: formData.name,
        type,
        estimatedHours: `${formData.estimatedHours}:00:00`,
        dueDate: formData.dueDate,
        status: "Pendente",
        weight: formData.weight,
        idDiscipline,
      }

      const url = isEditMode ? "http://localhost:8800/tasks" : "http://localhost:8800/tasks/"
      const method = isEditMode ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (!response.ok) throw new Error("Falha ao salvar atividade")

      onRefresh()
      onClose()
    } catch (error) {
      console.error("Erro ao enviar atividade:", error)
      alert("Erro ao salvar atividade.")
    }
  }

  const handleDelete = async () => {
    if (!editData?.id) return
    if (!confirm("Tem certeza que deseja excluir esta atividade?")) return
    try {
      const response = await fetch(`http://localhost:8800/tasks/${editData.id}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Erro ao excluir atividade")
      onRefresh()
      onClose()
    } catch (error) {
      console.error("Erro ao excluir atividade:", error)
      alert("Erro ao excluir trabalho.")
    }
  }

  const label = type === "Prova" ? "prova" : "trabalho"
  const title = isEditMode ? `Editar ${label}` : `Adicionar ${label}`

  return (
    <ModalShell title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Nome</label>
          <Input
            type="text"
            name="name"
            placeholder="Ex: Revisão Bibliográfica"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Duração estimada (horas)</label>
          <Input
            type="number"
            name="estimatedHours"
            placeholder="Ex: 8"
            min="0.5"
            step="0.5"
            required
            value={formData.estimatedHours}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Data de entrega</label>
          <Input
            type="date"
            name="dueDate"
            required
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Nível de dificuldade (1–10)</label>
          <Input
            name="weight"
            type="number"
            value={formData.weight}
            onChange={handleChange}
            required
            min="1"
            max="10"
            placeholder="Ex: 7"
          />
        </div>

        <div className="flex gap-3 pt-2">
          {isEditMode ? (
            <>
              <Button type="button" className="flex-1" variant="destructive" onClick={handleDelete}>
                Excluir
              </Button>
              <Button type="submit" className="flex-1" variant="yellow-primary">
                Salvar alterações
              </Button>
            </>
          ) : (
            <Button type="submit" className="w-full" variant="yellow-primary">
              Adicionar
            </Button>
          )}
        </div>
      </form>
    </ModalShell>
  )
}
