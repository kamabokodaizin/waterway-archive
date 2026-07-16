import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  Bounds,
  Center,
  Environment,
  Html,
  OrbitControls,
  useGLTF,
} from '@react-three/drei'

function ModelLoading() {
  return (
    <Html center>
      <div className="model-message">
        3Dモデルを読み込んでいます…
      </div>
    </Html>
  )
}

function ModelError() {
  return (
    <Html center>
      <div className="model-message error-message">
        3Dモデルを表示できません。
      </div>
    </Html>
  )
}

function WaterwayModel({ modelPath }) {
  const gltf = useGLTF(modelPath)

  return (
    <Center>
      <primitive object={gltf.scene} />
    </Center>
  )
}

function ModelViewer({ waterway }) {
  if (!waterway?.model) {
    return <ModelError />
  }

  return (
    <div className="viewer">
      <Canvas
        key={waterway.id}
        camera={{
          position: [4, 3, 4],
          fov: 45,
          near: 0.01,
          far: 10000,
        }}
        gl={{
          antialias: true,
          preserveDrawingBuffer: true,
        }}
      >
        <color attach="background" args={['#eef1f1']} />

        <ambientLight intensity={1.1} />

        <directionalLight
          position={[5, 8, 5]}
          intensity={1.3}
        />

        <directionalLight
          position={[-5, 3, -5]}
          intensity={0.5}
        />

        <Suspense fallback={<ModelLoading />}>
          <Bounds fit clip observe margin={1.15}>
            <WaterwayModel modelPath={waterway.model} />
          </Bounds>

          <Environment
            preset="city"
            environmentIntensity={0.3}
          />
        </Suspense>

        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          screenSpacePanning
        />
      </Canvas>
    </div>
  )
}

export default ModelViewer