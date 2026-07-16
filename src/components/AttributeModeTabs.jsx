const modes = [
  {
    id: 'all',
    name: 'すべて',
    count: 56,
  },
  {
    id: 'morphology',
    name: '形態',
    count: 28,
  },
  {
    id: 'function',
    name: '機能',
    count: 28,
  },
]

function AttributeModeTabs({
  selectedMode,
  onChange,
}) {
  return (
    <div
      className="attribute-mode-tabs"
      role="tablist"
      aria-label="属性表示区分"
    >
      {modes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          role="tab"
          aria-selected={selectedMode === mode.id}
          className={`attribute-mode-button ${
            selectedMode === mode.id ? 'active' : ''
          }`}
          onClick={() => onChange(mode.id)}
        >
          <span>{mode.name}</span>
          <small>{mode.count}</small>
        </button>
      ))}
    </div>
  )
}

export default AttributeModeTabs