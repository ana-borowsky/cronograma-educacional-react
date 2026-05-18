const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

export const ModalShell = ({ title, onClose, children, footer, maxWidth = "max-w-md", subtitle }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    onClick={onClose}
    role="dialog"
    aria-modal="true"
  >
    <div
      className={`relative bg-card text-card-foreground rounded-2xl shadow-2xl border border-border w-full ${maxWidth} max-h-[90vh] flex flex-col`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header — always visible */}
      <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-border flex-shrink-0">
        <div>
          <h2 className="text-base font-bold text-foreground">{title}</h2>
          {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="cursor-pointer p-1.5 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition flex-shrink-0 ml-4"
            aria-label="Fechar"
          >
            <XIcon />
          </button>
        )}
      </div>

      {/* Body — scrollable */}
      <div className="px-6 py-5 overflow-y-auto flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>

      {/* Footer — always visible */}
      {footer && (
        <div className="px-6 pb-5 pt-3 border-t border-border flex-shrink-0">
          {footer}
        </div>
      )}
    </div>
  </div>
)
