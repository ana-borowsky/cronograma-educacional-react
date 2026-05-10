export const GridSlot = ({ slotKey, dayIndex, timeIndex, isSelected, activeTab, handleSlotClick }) => {
  const isStudyMode = activeTab === 'estudo'

  let bgColor = 'bg-white'
  let cursor = isStudyMode ? 'cursor-pointer' : ''

  if (isStudyMode && isSelected) {
    bgColor = 'bg-gray-300 hover:bg-green-500'
  } else if (isStudyMode) {
    bgColor = 'bg-white hover:bg-gray-50'
  }

  return (
    <div
      key={slotKey}
      className={`
        time-slot text-xs transition-colors duration-200 
        ${bgColor} 
        ${cursor}
      `}
      style={{ gridColumn: dayIndex + 2, gridRow: timeIndex + 2 }}
      onClick={isStudyMode ? () => handleSlotClick(dayIndex, timeIndex) : undefined}
    ></div>
  )
}