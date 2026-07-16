import { useEffect, useMemo, useState } from 'react'

function WaterwaySidebar({
  areas,
  waterways,
  selectedId,
  onSelect,
}) {
  const groupedAreas = useMemo(() => {
    return areas.map((area) => ({
      ...area,
      waterways: waterways
        .filter((waterway) => waterway.area === area.id)
        .sort((first, second) =>
          first.name.localeCompare(second.name, 'ja', {
            numeric: true,
          }),
        ),
    }))
  }, [areas, waterways])

  const selectedWaterway = useMemo(() => {
    return waterways.find(
      (waterway) => waterway.id === selectedId,
    )
  }, [waterways, selectedId])

  const [openAreaIds, setOpenAreaIds] = useState(
    () => new Set(),
  )

  useEffect(() => {
    if (!selectedWaterway?.area) {
      return
    }

    setOpenAreaIds((current) => {
      const next = new Set(current)
      next.add(selectedWaterway.area)
      return next
    })
  }, [selectedWaterway?.area])

  function toggleArea(areaId) {
    setOpenAreaIds((current) => {
      const next = new Set(current)

      if (next.has(areaId)) {
        next.delete(areaId)
      } else {
        next.add(areaId)
      }

      return next
    })
  }

  function openAllAreas() {
    setOpenAreaIds(
      new Set(
        groupedAreas
          .filter((area) => area.waterways.length > 0)
          .map((area) => area.id),
      ),
    )
  }

  function closeAllAreas() {
    setOpenAreaIds(new Set())
  }

  return (
    <aside className="left-panel">
      <div className="panel-heading">
        <div>
          <p className="panel-label">調査区画</p>
          <span className="item-count">
            全{waterways.length}件
          </span>
        </div>

        <div className="area-control-buttons">
          <button
            type="button"
            onClick={openAllAreas}
          >
            全開
          </button>

          <button
            type="button"
            onClick={closeAllAreas}
          >
            全閉
          </button>
        </div>
      </div>

      <div className="area-list">
        {groupedAreas.map((area) => {
          const isOpen = openAreaIds.has(area.id)
          const hasWaterways =
            area.waterways.length > 0

          return (
            <section
              className="area-group"
              key={area.id}
            >
              <button
                type="button"
                className="area-button"
                onClick={() => toggleArea(area.id)}
                aria-expanded={isOpen}
              >
                <span
                  className={`area-arrow ${
                    isOpen ? 'open' : ''
                  }`}
                >
                  ›
                </span>

                <span>{area.name}</span>

                <span className="area-count">
                  {area.waterways.length}
                </span>
              </button>

              {isOpen && (
                <div className="waterway-list">
                  {hasWaterways ? (
                    area.waterways.map(
                      (waterway) => {
                        const isSelected =
                          waterway.id === selectedId

                        return (
                          <button
                            key={waterway.id}
                            type="button"
                            className={`waterway-button ${
                              isSelected
                                ? 'active'
                                : ''
                            }`}
                            onClick={() =>
                              onSelect(waterway.id)
                            }
                          >
                            <span className="status-dot" />

                            <span>
                              {waterway.name}
                            </span>
                          </button>
                        )
                      },
                    )
                  ) : (
                    <p className="area-empty">
                      登録データなし
                    </p>
                  )}
                </div>
              )}
            </section>
          )
        })}
      </div>
    </aside>
  )
}

export default WaterwaySidebar