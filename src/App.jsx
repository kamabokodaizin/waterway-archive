import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage, useGLTF } from '@react-three/drei'
import './App.css'

const attributes = [
  { name: '開渠', icon: '/icons/1.開渠.svg' },
  { name: '暗渠', icon: '/icons/2.暗渠.svg' },
  { name: '池', icon: '/icons/3.池.svg' },
  { name: '池＋魚', icon: '/icons/4.池＋魚.svg' },
  { name: '箱井戸', icon: '/icons/5.箱井戸.svg' },
  { name: '架構物', icon: '/icons/6.架構物.svg' },
  { name: '石垣', icon: '/icons/7.石垣.svg' },
  { name: 'RC', icon: '/icons/8.RC.svg' },
  { name: 'パイプ', icon: '/icons/9.パイプ.svg' },
  { name: '止水版', icon: '/icons/10.止水版.svg' },
  { name: '階段', icon: '/icons/11.階段.svg' },
]

const vector = [1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0]

function WaterwayModel() {
  const gltf = useGLTF('/models/A1.glb')
  return <primitive object={gltf.scene} />
}

function App() {
  const activeAttributes = attributes.filter((_, index) => vector[index] === 1)

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="eyebrow">3D WATERWAY ARCHIVE</p>
          <h1>水路3Dアーカイブ</h1>
        </div>

        <div className="header-meta">
          <span>対象</span>
          <strong>A1</strong>
        </div>
      </header>

      <main className="layout">
        <aside className="left-panel">
          <p className="panel-label">水路一覧</p>

          <button className="waterway-button active">
            <span className="status-dot" />
            A1
          </button>
        </aside>

        <section className="viewer-panel">
          <div className="viewer-heading">
            <div>
              <p className="panel-label">3D MODEL</p>
              <h2>A1</h2>
            </div>

            <div className="operation-note">
              左ドラッグ：回転　ホイール：拡大縮小
            </div>
          </div>

          <div className="viewer">
            <Canvas camera={{ position: [4, 3, 4], fov: 45 }}>
              <color attach="background" args={['#eef1f1']} />

              <Stage
                environment="city"
                intensity={0.7}
                adjustCamera
              >
                <WaterwayModel />
              </Stage>

              <OrbitControls
                makeDefault
                enableDamping
                dampingFactor={0.08}
              />
            </Canvas>
          </div>
        </section>

        <aside className="right-panel">
          <section>
            <p className="panel-label">該当属性</p>

            <div className="active-attribute-list">
              {activeAttributes.map((attribute) => (
                <div className="active-attribute" key={attribute.name}>
                  <img src={attribute.icon} alt="" />
                  <span>{attribute.name}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <p className="panel-label">分類ベクトル</p>

            <div className="vector-box">
              ({vector.join(', ')})
            </div>
          </section>

          <section>
            <p className="panel-label">全分類項目</p>

            <div className="all-attributes">
              {attributes.map((attribute, index) => {
                const active = vector[index] === 1

                return (
                  <div
                    className={`attribute-row ${active ? 'active' : ''}`}
                    key={attribute.name}
                  >
                    <span className="attribute-number">
                      {index + 1}
                    </span>

                    <img src={attribute.icon} alt="" />

                    <span>{attribute.name}</span>

                    <strong>{vector[index]}</strong>
                  </div>
                )
              })}
            </div>
          </section>
        </aside>
      </main>
    </div>
  )
}

export default App