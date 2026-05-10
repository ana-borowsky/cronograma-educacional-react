import { useState } from "react"

const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
  </svg>
)

export function DisciplineAInputStep({ onFileSelected }) {
  const [fileName, setFileName] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFile = (file) => {
    if (!file) return
    setFileName(file.name)
    onFileSelected(file)
  }

  const handleChange = (e) => handleFile(e.target.files[0])

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground leading-relaxed">
        Envie uma imagem ou PDF com o plano de ensino da disciplina. A I.A. vai extrair nome, sala, horários e dificuldade automaticamente.
      </p>

      <label
        htmlFor="file-upload"
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`
          cursor-pointer flex flex-col items-center justify-center gap-3
          w-full rounded-xl border-2 border-dashed px-6 py-10 transition duration-150
          ${isDragging
            ? 'border-yellow-400 bg-yellow-50'
            : fileName
              ? 'border-green-300 bg-green-50'
              : 'border-border bg-muted hover:border-foreground/50 hover:bg-muted/80'
          }
        `}
      >
        <div className={fileName ? 'text-green-500' : 'text-muted-foreground/40'}>
          <UploadIcon />
        </div>

        {fileName ? (
          <>
            <p className="text-sm font-semibold text-green-600">{fileName}</p>
            <p className="text-xs text-muted-foreground">Clique para trocar o arquivo</p>
          </>
        ) : (
          <>
            <p className="text-sm font-medium text-muted-foreground">
              Arraste o arquivo aqui ou <span className="text-yellow-600 font-semibold">clique para selecionar</span>
            </p>
            <p className="text-xs text-muted-foreground">PDF, PNG, JPG — até 10 MB</p>
          </>
        )}

        <input
          id="file-upload"
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          className="hidden"
          onChange={handleChange}
        />
      </label>
    </div>
  )
}
