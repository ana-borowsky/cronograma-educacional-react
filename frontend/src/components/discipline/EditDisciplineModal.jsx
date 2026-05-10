import { useEffect } from "react"
import { DisciplineForm } from "@/containers/discipline/DisciplineForm"
import { ModalShell } from "@/components/ui/modal-shell"

export const DisciplineFormModal = ({ isOpen, onClose, disciplineData, onRefresh }) => {
  const isEditing = !!disciplineData
  const title = isEditing ? `Editar disciplina` : "Adicionar disciplina"
  const subtitle = isEditing ? disciplineData.name : "Preencha os dados da nova disciplina"

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <ModalShell title={title} subtitle={subtitle} onClose={onClose}>
      <DisciplineForm
        disciplineData={disciplineData}
        onCancel={onClose}
        onRefresh={onRefresh}
      />
    </ModalShell>
  )
}

export default DisciplineFormModal
