import { useEffect, useState } from "react"
import { ProjectStep } from "@/components/discipline/wizard/ProjectStep"
import { DisciplineInputMethodStep } from "@/components/discipline/wizard/DisciplineInputMethodStep"
import { DisciplineManualInputStep } from "@/components/discipline/wizard/DisciplineManualInputStep"
import { DisciplineAInputStep } from "@/components/discipline/wizard/DisciplineAInputStep"
import { Button } from "@/components/ui/button"
import { ModalShell } from "@/components/ui/modal-shell"
import { createDiscipline } from "@/lib/api/discipline"
import { formatTimeForBackend } from "@/lib/utils"
import { uploadFile } from "@/lib/api/gemini"
import { useLoading } from "@/context/LoadingContext"

const STEPS = [
  { label: "Projeto" },
  { label: "Método" },
  { label: "Dados" },
]

const StepIndicator = ({ currentStep, total }) => (
  <div className="flex items-center justify-center gap-2 mb-6">
    {Array.from({ length: total }, (_, i) => {
      const n = i + 1
      const done = n < currentStep
      const active = n === currentStep
      return (
        <div key={n} className="flex items-center gap-2">
          <div className={`
            flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-all
            ${done ? 'bg-yellow-500 text-yellow-900' : active ? 'bg-yellow-500 text-yellow-900 ring-4 ring-yellow-100' : 'bg-muted text-muted-foreground'}
          `}>
            {done ? (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : n}
          </div>
          <span className={`text-xs font-medium ${active ? 'text-foreground' : 'text-muted-foreground'}`}>
            {STEPS[i].label}
          </span>
          {n < total && <div className={`w-8 h-px ${done ? 'bg-yellow-400' : 'bg-border'}`} />}
        </div>
      )
    })}
  </div>
)

export const AddDisciplineModal = ({ idUser, onClose, onRefresh }) => {
  const { isLoading, setLoading } = useLoading()
  const [step, setStep] = useState(1)
  const [disciplineInputMethod, setDisciplineInputMethod] = useState("ai")
  const [project, setProject] = useState("vestibular")
  const [disciplineData, setDisciplineData] = useState({
    name: "",
    classroom: "",
    schedules: [{ day: "", startTime: "", endTime: "" }],
    weight: "",
    color: "blue",
  })
  const [file, setFile] = useState()

  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = "" }
  }, [])

  const handleOverlayClick = (e) => {
    if (e.target !== e.currentTarget) return
    onClose()
  }

  const saveManual = async () => {
    if (!validateDisciplineData()) {
      alert("Preencha todos os campos")
      return
    }
    const payload = {
      ...disciplineData,
      project,
      schedules: disciplineData.schedules.map(s => ({
        day: s.day,
        startTime: formatTimeForBackend(s.startTime),
        endTime: formatTimeForBackend(s.endTime),
      })),
      idUser,
    }
    try {
      const response = await createDiscipline(payload)
      if (!response.ok) throw new Error("Erro ao salvar a disciplina.")
      onRefresh()
      onClose()
    } catch (err) {
      alert(err.message)
    }
  }

  const saveFile = async () => {
    setLoading(true)
    const reader = new FileReader()
    reader.onload = (event) => {
      upload({
        file: event.target.result,
        filename: file.name,
        mimetype: file.type,
        project,
      })
    }
    reader.readAsDataURL(file)
  }

  const upload = async (payload) => {
    try {
      const response = await uploadFile(1, payload)
      if (!response.ok) throw new Error("Erro ao salvar a disciplina.")
      onRefresh()
      onClose()
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1)
      return
    }
    disciplineInputMethod === "manual" ? saveManual() : saveFile()
  }

  const validateDisciplineData = () => {
    if (!disciplineData.name || !disciplineData.classroom || !disciplineData.weight || !disciplineData.color) return false
    return disciplineData.schedules.length > 0 &&
      disciplineData.schedules.every(s => s.day && s.startTime && s.endTime)
  }

  return (
    <ModalShell title="Inserir disciplina" onClose={onClose}>
      <StepIndicator currentStep={step} total={3} />

      {step === 1 && <ProjectStep selectedProject={project} onProjectSelected={setProject} />}
      {step === 2 && <DisciplineInputMethodStep disciplineInputMethod={disciplineInputMethod} setDisciplineInputMethod={setDisciplineInputMethod} />}
      {step === 3 && (
        disciplineInputMethod === "manual"
          ? <DisciplineManualInputStep disciplineData={disciplineData} setDisciplineData={setDisciplineData} />
          : <DisciplineAInputStep onFileSelected={setFile} />
      )}

      <div className="flex gap-3 mt-6">
        {step > 1 && (
          <Button type="button" variant="secondary" className="flex-1" onClick={() => setStep(step - 1)}>
            Voltar
          </Button>
        )}
        <Button
          type="button"
          variant="yellow-primary"
          className={step > 1 ? "flex-1" : "w-full"}
          onClick={nextStep}
          disabled={isLoading}
        >
          {isLoading ? "Salvando..." : step === 3 ? "Enviar" : "Próximo"}
        </Button>
      </div>
    </ModalShell>
  )
}

export default AddDisciplineModal
