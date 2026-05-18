import { useState } from "react"

const PRESET_PROJECTS = [
  "Vestibular", "ENEM", "Concurso", "OAB", "ENADE",
  "1º Período", "2º Período", "3º Período", "4º Período",
  "1º Ano", "2º Ano", "3º Ano",
]

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
)

export function ProjectStep({ selectedProject, onProjectSelected }) {
  const [extras, setExtras] = useState([])
  const [isAdding, setIsAdding] = useState(false)
  const [newName, setNewName] = useState("")

  const allProjects = [...PRESET_PROJECTS, ...extras]

  const handleAdd = () => {
    const trimmed = newName.trim()
    if (!trimmed) return
    if (allProjects.map(p => p.toLowerCase()).includes(trimmed.toLowerCase())) {
      onProjectSelected(trimmed)
      setIsAdding(false)
      setNewName("")
      return
    }
    setExtras(prev => [...prev, trimmed])
    onProjectSelected(trimmed)
    setIsAdding(false)
    setNewName("")
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Selecione o projeto ao qual esta disciplina pertence.</p>

      <div className="flex flex-wrap gap-2">
        {allProjects.map(p => (
          <button
            key={p}
            type="button"
            onClick={() => onProjectSelected(p)}
            className={`
              cursor-pointer px-3 py-1.5 rounded-full text-sm font-medium border transition duration-150
              ${selectedProject?.toLowerCase() === p.toLowerCase()
                ? 'bg-yellow-50 border-yellow-400 text-yellow-700'
                : 'bg-card border-border text-foreground hover:border-foreground/50 hover:bg-muted'
              }
            `}
          >
            {p}
          </button>
        ))}

        {isAdding ? (
          <div className="flex items-center gap-1.5">
            <input
              autoFocus
              type="text"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd() } if (e.key === 'Escape') { setIsAdding(false); setNewName("") } }}
              placeholder="Nome do projeto…"
              className="h-8 px-3 text-sm rounded-full border border-yellow-400 outline-none focus:ring-2 focus:ring-yellow-100 w-36"
            />
            <button type="button" onClick={handleAdd} className="cursor-pointer text-xs text-yellow-600 font-semibold hover:underline">OK</button>
            <button type="button" onClick={() => { setIsAdding(false); setNewName("") }} className="cursor-pointer text-xs text-muted-foreground hover:text-foreground">Cancelar</button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="cursor-pointer flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium border border-dashed border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground transition"
          >
            <PlusIcon /> Novo
          </button>
        )}
      </div>

      {selectedProject && (
        <p className="text-xs text-muted-foreground">
          Selecionado: <span className="font-semibold text-foreground">{selectedProject}</span>
        </p>
      )}
    </div>
  )
}
