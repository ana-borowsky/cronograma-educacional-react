export const TabButton = ({ tabId, children, activeTab, setActiveTab }) => {
  const isActive = activeTab === tabId;

  return (
    <button
      onClick={() => setActiveTab(tabId)}
      className={`
        cursor-pointer text-sm font-medium px-4 py-1.5 rounded-full transition duration-200 ease-in-out
        ${isActive
          ? 'bg-muted text-foreground border border-border'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }
      `}
    >
      {children}
    </button>
  )
}