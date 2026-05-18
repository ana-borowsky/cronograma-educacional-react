import { useEffect, useRef } from "react"
import { DisciplineForm } from "@/containers/discipline/DisciplineForm"
import { ModalShell } from "@/components/ui/modal-shell"
import { Button } from "@/components/ui/button"

export const DisciplineFormModal = ({ isOpen, onClose, disciplineData, onRefresh }) => {
  const isEditing = !!disciplineData
  const title = isEditing ? "Editar disciplina" : "Adicionar disciplina"
  const subtitle = isEditing ? disciplineData.name : "Preencha os dados da nova disciplina"
  const formRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  if (!isOpen) return null

  const footer = (
    <div className="flex gap-3">
      {isEditing && (
        <Button
          type="button"
          variant="destructive"
          className="flex-1"
          onClick={() => formRef.current?.requestDelete()}
        >
          Excluir
        </Button>
      )}
      <Button
        type="button"
        variant="yellow-primary"
        className="flex-1"
        onClick={() => formRef.current?.requestSubmit()}
      >
        Salvar
      </Button>
    </div>
  )

  return (
    <ModalShell title={title} subtitle={subtitle} onClose={onClose} footer={footer}>
      <DisciplineForm
        ref={formRef}
        disciplineData={disciplineData}
        onCancel={onClose}
        onRefresh={onRefresh}
        hideButtons
      />
    </ModalShell>
  )
}

export default DisciplineFormModal
