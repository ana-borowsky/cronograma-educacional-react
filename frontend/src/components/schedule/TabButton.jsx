export const TabButton = ({ tabId, children, activeTab, setActiveTab }) => {
  const isActive = activeTab === tabId;

  return (
    <button
      onClick={() => setActiveTab(tabId)}
      className={`
        text-sm font-medium px-4 py-1.5 rounded-full transition duration-200 ease-in-out cursor-pointer
        ${isActive
          ? 'bg-gray-100 text-gray-800 border border-gray-300'
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
        }
      `}
    >
      {children}
    </button>
  )
}