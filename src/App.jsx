import { useEffect, useMemo, useState } from 'react'
import AttributePanel from './components/AttributePanel'
import ModelViewer from './components/ModelViewer'
import WaterwaySidebar from './components/WaterwaySidebar'
import { useWaterwayData } from './hooks/useWaterwayData'

function StartupScreen({
  label,
  title,
  message,
}) {
  return (
    <main className="startup-screen">
      <div className="startup-card">
        <p className="panel-label">{label}</p>
        <h1>{title}</h1>

        {message && <p>{message}</p>}
      </div>
    </main>
  )
}

function App() {
  const { data, error, loading } =
    useWaterwayData()

  const [selectedId, setSelectedId] =
    useState('')

  useEffect(() => {
    if (data?.waterways?.length && !selectedId) {
      setSelectedId(data.waterways[0].id)
    }
  }, [data, selectedId])

  const selectedWaterway = useMemo(() => {
    if (!data?.waterways?.length) {
      return null
    }

    return (
      data.waterways.find(
        (waterway) =>
          waterway.id === selectedId,
      ) ?? data.waterways[0]
    )
  }, [data, selectedId])

  if (loading) {
    return (
      <StartupScreen
        label="LOADING"
        title="水路データを読み込んでいます"
      />
    )
  }

  if (error) {
    return (
      <StartupScreen
        label="ERROR"
        title="データを読み込めませんでした"
        message={error}
      />
    )
  }

  if (!data || !selectedWaterway) {
    return (
      <StartupScreen
        label="ERROR"
        title="表示できる水路がありません"
      />
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="eyebrow">
            3D WATERWAY ARCHIVE
          </p>

          <h1>水路3Dアーカイブ</h1>
        </div>

        <div className="header-meta">
          <span>対象</span>
          <strong>
            {selectedWaterway.name}
          </strong>
        </div>
      </header>

      <main className="layout">
        <WaterwaySidebar
          areas={data.areas}
          waterways={data.waterways}
          selectedId={selectedWaterway.id}
          onSelect={setSelectedId}
        />

        <section className="viewer-panel">
          <div className="viewer-heading">
            <div>
              <p className="panel-label">
                3D MODEL
              </p>

              <h2>
                {selectedWaterway.name}
              </h2>
            </div>

            <div className="operation-note">
              左ドラッグ：回転
              <br />
              ホイール：拡大縮小
              <br />
              右ドラッグ：平行移動
            </div>
          </div>

          <ModelViewer
            waterway={selectedWaterway}
          />
        </section>

        <AttributePanel
          groups={data.groups}
          attributes={data.attributes}
          waterway={selectedWaterway}
        />
      </main>
    </div>
  )
}

export default App