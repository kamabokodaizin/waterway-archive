import { useMemo, useState } from 'react'
import AttributeModeTabs from './AttributeModeTabs'
import AttributeTree from './AttributeTree'

function AttributeIcon({ attribute }) {
  if (attribute.icon) {
    return (
      <img
        src={attribute.icon}
        alt={attribute.name}
      />
    )
  }

  return (
    <span className="attribute-placeholder">
      {attribute.index}
    </span>
  )
}

function AttributePanel({
  groups,
  attributes,
  waterway,
}) {
  const [selectedMode, setSelectedMode] =
    useState('all')

  const visibleAttributes = useMemo(() => {
    if (selectedMode === 'all') {
      return attributes
    }

    return attributes.filter(
      (attribute) => attribute.group === selectedMode,
    )
  }, [attributes, selectedMode])

  const activeAttributes = useMemo(() => {
    return visibleAttributes.filter(
      (attribute) =>
        waterway.vector[attribute.index - 1] === 1,
    )
  }, [visibleAttributes, waterway])

  const visibleVector = useMemo(() => {
    if (selectedMode === 'morphology') {
      return waterway.vector.slice(0, 28)
    }

    if (selectedMode === 'function') {
      return waterway.vector.slice(28, 56)
    }

    return waterway.vector
  }, [selectedMode, waterway])

  const visibleGroups = useMemo(() => {
    if (selectedMode === 'all') {
      return groups
    }

    return groups.filter(
      (group) => group.id === selectedMode,
    )
  }, [groups, selectedMode])

  return (
    <aside className="right-panel">
      <section>
        <p className="panel-label">表示区分</p>

        <AttributeModeTabs
          selectedMode={selectedMode}
          onChange={setSelectedMode}
        />
      </section>

      <section>
        <div className="section-heading-row">
          <p className="panel-label">該当属性</p>

          <span className="active-count">
            {activeAttributes.length}件
          </span>
        </div>

        <div className="active-attribute-list">
          {activeAttributes.length > 0 ? (
            activeAttributes.map((attribute) => (
              <div
                className="active-attribute"
                key={attribute.id}
              >
                <AttributeIcon attribute={attribute} />

                <div className="active-attribute-text">
                  <span>{attribute.name}</span>

                  <small>
                    {[
                      groups.find(
                        (group) =>
                          group.id === attribute.group,
                      )?.name,
                      ...attribute.path,
                    ]
                      .filter(Boolean)
                      .join(' ＞ ')}
                  </small>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-message">
              この区分に該当する属性はありません。
            </p>
          )}
        </div>
      </section>

      <section>
        <div className="section-heading-row">
          <p className="panel-label">分類ベクトル</p>

          <span className="vector-length">
            {visibleVector.length}次元
          </span>
        </div>

        <div className="vector-box">
          ({visibleVector.join(', ')})
        </div>
      </section>

      <section>
        <div className="section-heading-row">
          <p className="panel-label">分類ツリー</p>

          <span className="item-count">
            {visibleAttributes.length}項目
          </span>
        </div>

        <AttributeTree
          attributes={visibleAttributes}
          groups={visibleGroups}
          vector={waterway.vector}
        />
      </section>
    </aside>
  )
}

export default AttributePanel