import DisciplineForm from "@/components/discipline/DisciplineForm"

export function DisciplineManualInputStep({ disciplineData, setDisciplineData }) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground mb-4">Preencha os dados da disciplina abaixo.</p>
      <DisciplineForm disciplineData={disciplineData} setDisciplineData={setDisciplineData} />
    </div>
  )
}
