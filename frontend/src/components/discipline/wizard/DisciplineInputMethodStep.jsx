const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
)

const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6.3 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
  </svg>
)

const OPTIONS = [
  {
    value: "ai",
    icon: <SparklesIcon />,
    title: "Via Inteligência Artificial",
    desc: "Faça upload do plano de ensino e a I.A. extrai nome, sala, horários e dificuldade automaticamente.",
    accent: "yellow",
  },
  {
    value: "manual",
    icon: <PencilIcon />,
    title: "Inserção manual",
    desc: "Preencha os campos você mesmo. Ideal quando você já tem as informações em mãos.",
    accent: "gray",
  },
]

export function DisciplineInputMethodStep({ disciplineInputMethod, setDisciplineInputMethod }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Como você quer inserir os dados da disciplina?</p>

      <div className="flex flex-col gap-3">
        {OPTIONS.map(({ value, icon, title, desc, accent }) => {
          const isSelected = disciplineInputMethod === value
          return (
            <button
              key={value}
              type="button"
              onClick={() => setDisciplineInputMethod(value)}
              className={`
                cursor-pointer w-full text-left flex items-start gap-4 p-4 rounded-xl border-2 transition duration-150
                ${isSelected
                  ? 'border-yellow-400 bg-yellow-50'
                  : 'border-border bg-card hover:border-border/80 hover:bg-muted'
                }
              `}
            >
              <div className={`mt-0.5 flex-shrink-0 ${isSelected ? 'text-yellow-600' : 'text-muted-foreground'}`}>
                {icon}
              </div>
              <div>
                <p className={`text-sm font-semibold ${isSelected ? 'text-yellow-800' : 'text-foreground'}`}>{title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
              </div>
              <div className={`
                ml-auto mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition
                ${isSelected ? 'border-yellow-500 bg-yellow-500' : 'border-border'}
              `}>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
