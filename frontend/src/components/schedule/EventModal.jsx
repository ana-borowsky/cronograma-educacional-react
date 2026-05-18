import { ModalShell } from "@/components/ui/modal-shell"

const colorDot = {
  yellow: "bg-yellow-500", blue:   "bg-blue-500",   purple: "bg-purple-500",
  green:  "bg-green-500",  red:    "bg-red-500",    orange: "bg-orange-500",
  pink:   "bg-pink-500",   white:  "bg-gray-200",   black:  "bg-gray-900",
}

const typeBadge = {
  Prova:    "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400",
  Trabalho: "bg-green-50 dark:bg-green-950/40 text-green-600 dark:text-green-400",
}

const formatDate = (raw) => {
  if (!raw) return null
  const d = new Date(raw)
  return d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })
}

const formatDueDate = (raw) => {
  if (!raw) return null
  const d = new Date(raw)
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "short", year: "numeric" })
}

const pad = (n) => String(n).padStart(2, "0")

const Row = ({ label, children }) => (
  <div className="flex items-start gap-3 py-2.5 border-b border-border last:border-0">
    <span className="text-xs font-medium text-muted-foreground w-24 flex-shrink-0 pt-0.5">{label}</span>
    <span className="text-sm text-foreground">{children}</span>
  </div>
)

export const EventModal = ({ event, onClose }) => {
  if (!event) return null

  const dot = colorDot[event.color] || "bg-gray-400"
  const badge = typeBadge[event.taskType] || "bg-muted text-muted-foreground"

  return (
    <ModalShell
      title={event.text}
      subtitle={
        <span className="flex items-center gap-1.5 mt-0.5">
          <span className={`w-2 h-2 rounded-full inline-block ${dot}`} />
          {event.disciplineName || "Disciplina"}
        </span>
      }
      onClose={onClose}
      maxWidth="max-w-sm"
    >
      <div className="divide-y divide-border">
        {event.taskType && (
          <Row label="Tipo">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${badge}`}>
              {event.taskType}
            </span>
          </Row>
        )}

        <Row label="Agendado para">
          {formatDate(event.executionDate) || "—"}
        </Row>

        <Row label="Horário">
          {pad(event.startHour)}:00 – {pad(event.endHour)}:00
        </Row>

        {event.taskDueDate && (
          <Row label="Entrega">
            {formatDueDate(event.taskDueDate)}
          </Row>
        )}

        {event.taskWeight && (
          <Row label="Dificuldade">
            {event.taskWeight}/10
          </Row>
        )}
      </div>
    </ModalShell>
  )
}
