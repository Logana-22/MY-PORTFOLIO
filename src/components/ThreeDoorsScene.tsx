import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { DoorConfig } from '../data/portfolioData';

const DOOR_W = 1.46;
const STRAIGHT_H = 2.25;
const ARCH_R = DOOR_W / 2; // 0.73 -> total arch height 2.98
const DOOR_THICKNESS = 0.095;
const SPACING = 2.18;

export const DOOR_X_POSITIONS = [-1.5 * SPACING, -0.5 * SPACING, 0.5 * SPACING, 1.5 * SPACING];

function createWoodTextures(): { bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const width = 256;
  const height = 512;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d')!;

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, width, height);

  rCtx.fillStyle = '#999999';
  rCtx.fillRect(0, 0, width, height);

  for (let x = 0; x < width; x++) {
    const wave = Math.sin(x * 0.22) * 14 + Math.sin(x * 0.65) * 6;
    const tone = Math.max(92, Math.min(165, Math.round(128 + wave)));
    bCtx.fillStyle = `rgb(${tone},${tone},${tone})`;
    bCtx.fillRect(x, 0, 1, height);

    const rTone = Math.max(120, Math.min(190, Math.round(156 - wave * 0.6)));
    rCtx.fillStyle = `rgb(${rTone},${rTone},${rTone})`;
    rCtx.fillRect(x, 0, 1, height);
  }

  for (let i = 0; i < 650; i++) {
    const px = (i * 73) % width;
    const py = (i * 139) % height;
    const len = 14 + (i % 28);
    bCtx.fillStyle = i % 2 === 0 ? 'rgba(95,95,95,0.22)' : 'rgba(165,165,165,0.16)';
    bCtx.fillRect(px, py, 1, len);
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { bumpMap, roughnessMap };
}

function createArchShape(width: number, straightH: number): THREE.Shape {
  const half = width / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(half, 0);
  shape.lineTo(half, straightH);
  shape.absarc(0, straightH, half, 0, Math.PI, false);
  shape.lineTo(-half, 0);
  return shape;
}

function createDoorLeafShape(width: number, straightH: number): THREE.Shape {
  const r = width / 2;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(width, 0);
  shape.lineTo(width, straightH);
  shape.absarc(r, straightH, r, 0, Math.PI, false);
  shape.lineTo(0, 0);
  return shape;
}

function createFrameGeometry(innerW: number, straightH: number, frameThick: number): THREE.ExtrudeGeometry {
  const outerW = innerW + frameThick * 2;
  const outerShape = createArchShape(outerW, straightH);
  const innerHole = new THREE.Path();
  const half = innerW / 2;
  innerHole.moveTo(-half, 0);
  innerHole.lineTo(-half, straightH);
  innerHole.absarc(0, straightH, half, Math.PI, 0, true);
  innerHole.lineTo(half, 0);
  innerHole.lineTo(-half, 0);
  outerShape.holes.push(innerHole);

  return new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.016,
    bevelSegments: 3,
    curveSegments: 40,
  });
}

function createWallWithArchedCutouts(): THREE.ExtrudeGeometry {
  const wallW = 38;
  const wallH = 9;
  const shape = new THREE.Shape();
  shape.moveTo(-wallW / 2, 0);
  shape.lineTo(wallW / 2, 0);
  shape.lineTo(wallW / 2, wallH);
  shape.lineTo(-wallW / 2, wallH);
  shape.lineTo(-wallW / 2, 0);

  const openW = DOOR_W + 0.04;
  const openHalf = openW / 2;
  const openStraight = STRAIGHT_H + 0.02;

  for (const cx of DOOR_X_POSITIONS) {
    const hole = new THREE.Path();
    hole.moveTo(cx - openHalf, 0);
    hole.lineTo(cx - openHalf, openStraight);
    hole.absarc(cx, openStraight, openHalf, Math.PI, 0, true);
    hole.lineTo(cx + openHalf, 0);
    hole.lineTo(cx - openHalf, 0);
    shape.holes.push(hole);
  }

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: false,
    curveSegments: 40,
  });
}

function createUpperRaisedPanelGeometry(
  panelW: number,
  baseH: number,
  archRadius: number,
  isLeft: boolean
): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  if (isLeft) {
    s.moveTo(0, 0);
    s.lineTo(panelW, 0);
    s.lineTo(panelW, baseH + archRadius * 0.65);
    s.quadraticCurveTo(panelW * 0.45, baseH + archRadius * 0.62, 0, baseH);
    s.lineTo(0, 0);
  } else {
    s.moveTo(0, 0);
    s.lineTo(panelW, 0);
    s.lineTo(panelW, baseH);
    s.quadraticCurveTo(panelW * 0.55, baseH + archRadius * 0.62, 0, baseH + archRadius * 0.65);
    s.lineTo(0, 0);
  }
  return new THREE.ExtrudeGeometry(s, {
    depth: 0.024,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 20,
  });
}

function createRectRaisedPanelGeometry(w: number, h: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(w, 0);
  s.lineTo(w, h);
  s.lineTo(0, h);
  s.lineTo(0, 0);
  return new THREE.ExtrudeGeometry(s, {
    depth: 0.024,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
}

interface IndependentDoorProps {
  door: DoorConfig;
  index: number;
  xPos: number;
  legendHovered: boolean;
  isOpening: boolean;
  anyOpening: boolean;
  woodMaps: { bumpMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture };
  onDirectHover: (index: number | null) => void;
  onSelect: (door: DoorConfig, index: number) => void;
}

const IndependentArchitecturalDoor = memo(function IndependentArchitecturalDoor({
  door,
  index,
  xPos,
  legendHovered,
  isOpening,
  anyOpening,
  woodMaps,
  onDirectHover,
  onSelect,
}: IndependentDoorProps) {
  const [selfHovered, setSelfHovered] = useState(false);

  const pivotRef = useRef<THREE.Group>(null);
  const handleRef = useRef<THREE.Group>(null);
  const thresholdLightRef = useRef<THREE.PointLight>(null);
  const hallwayLightRef = useRef<THREE.PointLight>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);

  const activeHover = !anyOpening && (selfHovered || legendHovered);

  const geometries = useMemo(() => {
    const frameGeom = createFrameGeometry(DOOR_W + 0.02, STRAIGHT_H + 0.01, 0.14);
    const innerArchGeom = createFrameGeometry(DOOR_W - 0.16, STRAIGHT_H - 0.12, 0.11);
    const doorShape = createDoorLeafShape(DOOR_W, STRAIGHT_H);
    const leafGeom = new THREE.ExtrudeGeometry(doorShape, {
      depth: DOOR_THICKNESS,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
      curveSegments: 40,
    });
    const upperLeftPanel = createUpperRaisedPanelGeometry(0.45, 0.96, ARCH_R, true);
    const upperRightPanel = createUpperRaisedPanelGeometry(0.45, 0.96, ARCH_R, false);
    const lowerPanel = createRectRaisedPanelGeometry(0.45, 0.72);
    return { frameGeom, innerArchGeom, leafGeom, upperLeftPanel, upperRightPanel, lowerPanel };
  }, []);

  useEffect(() => {
    return () => {
      geometries.frameGeom.dispose();
      geometries.innerArchGeom.dispose();
      geometries.leafGeom.dispose();
      geometries.upperLeftPanel.dispose();
      geometries.upperRightPanel.dispose();
      geometries.lowerPanel.dispose();
    };
  }, [geometries]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (pivotRef.current) {
      const targetAngle = isOpening ? -1.52 : activeHover ? -0.08 : 0;
      pivotRef.current.rotation.y = THREE.MathUtils.lerp(
        pivotRef.current.rotation.y,
        targetAngle,
        dt * (isOpening ? 4.4 : 7.0)
      );
    }

    if (handleRef.current) {
      const targetHandle = isOpening ? -0.4 : activeHover ? -0.2 : 0;
      handleRef.current.rotation.z = THREE.MathUtils.lerp(
        handleRef.current.rotation.z,
        targetHandle,
        dt * 11
      );
    }

    if (thresholdLightRef.current) {
      const targetIntensity = isOpening ? 6.2 : activeHover ? 2.1 : 0.35;
      thresholdLightRef.current.intensity = THREE.MathUtils.lerp(
        thresholdLightRef.current.intensity,
        targetIntensity,
        dt * 5.5
      );
    }

    if (hallwayLightRef.current) {
      const targetHall = isOpening ? 5.5 : activeHover ? 1.8 : 0.4;
      hallwayLightRef.current.intensity = THREE.MathUtils.lerp(
        hallwayLightRef.current.intensity,
        targetHall,
        dt * 5.0
      );
    }

    if (spotLightRef.current) {
      const targetSpot = isOpening ? 4.8 : activeHover ? 4.2 : 2.3;
      spotLightRef.current.intensity = THREE.MathUtils.lerp(
        spotLightRef.current.intensity,
        targetSpot,
        dt * 6.5
      );
    }
  });

  const brassMaterial = (
    <meshStandardMaterial color="#C4A672" metalness={0.86} roughness={0.28} />
  );

  return (
    <group position={[xPos, 0, 0]}>
      <spotLight
        ref={spotLightRef}
        position={[0, 4.35, 2.3]}
        angle={0.38}
        penumbra={0.88}
        intensity={2.3}
        color="#F5EFE4"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />

      {/* Deep Architectural Pathway / Corridor Beyond This Doorway */}
      <group position={[0, 0, -2.3]}>
        <mesh position={[0, 1.75, -2.1]} receiveShadow>
          <planeGeometry args={[2.3, 3.8]} />
          <meshStandardMaterial color={door.alcoveColor} roughness={0.82} />
        </mesh>

        <mesh geometry={geometries.innerArchGeom} position={[0, 0, -1.6]} receiveShadow>
          <meshStandardMaterial color="#1F222B" roughness={0.68} metalness={0.1} />
        </mesh>

        <mesh position={[-0.92, 1.75, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[4.4, 3.8]} />
          <meshStandardMaterial color={door.alcoveColor} roughness={0.86} />
        </mesh>
        <mesh position={[0.92, 1.75, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[4.4, 3.8]} />
          <meshStandardMaterial color={door.alcoveColor} roughness={0.86} />
        </mesh>

        {[-0.6, -1.4].map((pz) => (
          <group key={pz}>
            <mesh position={[-0.86, 1.5, pz]}>
              <boxGeometry args={[0.1, 3.1, 0.14]} />
              <meshStandardMaterial color="#232630" roughness={0.75} />
            </mesh>
            <mesh position={[0.86, 1.5, pz]}>
              <boxGeometry args={[0.1, 3.1, 0.14]} />
              <meshStandardMaterial color="#232630" roughness={0.75} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 3.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.3, 4.4]} />
          <meshStandardMaterial color="#1A1C24" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[2.3, 4.4]} />
          <meshStandardMaterial color="#21232B" roughness={0.62} metalness={0.12} />
        </mesh>

        <pointLight
          ref={thresholdLightRef}
          position={[0, 2.15, 1.4]}
          distance={4.5}
          decay={1.8}
          intensity={0.35}
          color="#F3E5CE"
        />
        <pointLight
          ref={hallwayLightRef}
          position={[0, 2.15, -1.25]}
          distance={5.2}
          decay={1.7}
          intensity={0.4}
          color="#EFE0C6"
        />
      </group>

      {/* Dimensional Outer Doorframe */}
      <mesh geometry={geometries.frameGeom} position={[0, 0, -0.06]} castShadow receiveShadow>
        <meshStandardMaterial color="#20222B" roughness={0.62} metalness={0.14} />
      </mesh>

      {/* Stone Threshold Sill */}
      <mesh position={[0, 0.015, 0.05]} receiveShadow castShadow>
        <boxGeometry args={[DOOR_W + 0.34, 0.03, 0.36]} />
        <meshStandardMaterial color="#262831" roughness={0.55} metalness={0.15} />
      </mesh>

      {/* Independent Hinged 3D Arched Wooden Door Leaf */}
      <group
        ref={pivotRef}
        position={[-DOOR_W / 2, 0.03, -0.02]}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (anyOpening) return;
          document.body.style.cursor = 'pointer';
          setSelfHovered(true);
          onDirectHover(index);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          setSelfHovered(false);
          onDirectHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (anyOpening) return;
          onSelect(door, index);
        }}
      >
        <mesh geometry={geometries.leafGeom} castShadow receiveShadow>
          <meshStandardMaterial
            color={door.doorColor}
            roughness={0.56}
            metalness={0.06}
            bumpMap={woodMaps.bumpMap}
            bumpScale={0.012}
            roughnessMap={woodMaps.roughnessMap}
          />
        </mesh>

        <mesh
          geometry={geometries.upperLeftPanel}
          position={[0.2, 1.26, DOOR_THICKNESS]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={door.doorColor}
            roughness={0.5}
            metalness={0.08}
            bumpMap={woodMaps.bumpMap}
            bumpScale={0.01}
          />
        </mesh>
        <mesh
          geometry={geometries.upperRightPanel}
          position={[0.81, 1.26, DOOR_THICKNESS]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={door.doorColor}
            roughness={0.5}
            metalness={0.08}
            bumpMap={woodMaps.bumpMap}
            bumpScale={0.01}
          />
        </mesh>
        <mesh
          geometry={geometries.lowerPanel}
          position={[0.2, 0.24, DOOR_THICKNESS]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={door.doorColor}
            roughness={0.5}
            metalness={0.08}
            bumpMap={woodMaps.bumpMap}
            bumpScale={0.01}
          />
        </mesh>
        <mesh
          geometry={geometries.lowerPanel}
          position={[0.81, 0.24, DOOR_THICKNESS]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={door.doorColor}
            roughness={0.5}
            metalness={0.08}
            bumpMap={woodMaps.bumpMap}
            bumpScale={0.01}
          />
        </mesh>

        {[0.48, 1.44, 2.22].map((hy) => (
          <group key={hy} position={[0.01, hy, DOOR_THICKNESS + 0.008]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.018, 0.018, 0.14, 14]} />
              {brassMaterial}
            </mesh>
            <mesh position={[0.025, 0, -0.004]}>
              <boxGeometry args={[0.05, 0.12, 0.012]} />
              {brassMaterial}
            </mesh>
          </group>
        ))}

        <group position={[DOOR_W - 0.125, 1.15, DOOR_THICKNESS + 0.012]}>
          <mesh castShadow>
            <boxGeometry args={[0.068, 0.24, 0.014]} />
            {brassMaterial}
          </mesh>
          <mesh position={[0, -0.055, 0.009]}>
            <cylinderGeometry args={[0.012, 0.012, 0.006, 16]} />
            <meshStandardMaterial color="#14151A" roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.072, 0.009]}>
            <boxGeometry args={[0.009, 0.026, 0.006]} />
            <meshStandardMaterial color="#14151A" roughness={0.9} />
          </mesh>

          <group ref={handleRef} position={[0.008, 0.045, 0.026]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.015, 0.015, 0.045, 16]} />
              {brassMaterial}
            </mesh>
            <mesh position={[-0.065, 0, 0.022]} castShadow>
              <boxGeometry args={[0.14, 0.022, 0.018]} />
              {brassMaterial}
            </mesh>
          </group>
        </group>

        <mesh position={[DOOR_W / 2, 1.09, DOOR_THICKNESS + 0.01]} castShadow>
          <boxGeometry args={[0.2, 0.07, 0.008]} />
          {brassMaterial}
        </mesh>
      </group>
    </group>
  );
});

interface DoorsSceneContentProps {
  doors: DoorConfig[];
  hoveredLegendIndex: number | null;
  openingIndex: number | null;
  focusedIndex: number;
  isCompactViewport: boolean;
  onDirectHover: (index: number | null) => void;
  onSelect: (door: DoorConfig, index: number) => void;
}

function DoorsSceneContent({
  doors,
  hoveredLegendIndex,
  openingIndex,
  focusedIndex,
  isCompactViewport,
  onDirectHover,
  onSelect,
}: DoorsSceneContentProps) {
  const { camera } = useThree();
  const woodMaps = useMemo(() => createWoodTextures(), []);
  const wallGeom = useMemo(() => createWallWithArchedCutouts(), []);

  useEffect(() => {
    return () => {
      woodMaps.bumpMap.dispose();
      woodMaps.roughnessMap.dispose();
      wallGeom.dispose();
    };
  }, [woodMaps, wallGeom]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (openingIndex !== null) {
      const doorX = DOOR_X_POSITIONS[openingIndex];
      const targetPos = new THREE.Vector3(doorX, 1.5, 0.15);
      const lookTarget = new THREE.Vector3(doorX, 1.46, -3.6);
      camera.position.lerp(targetPos, dt * 2.2);
      camera.lookAt(lookTarget);
      return;
    }

    if (isCompactViewport) {
      const doorX = DOOR_X_POSITIONS[focusedIndex];
      const targetPos = new THREE.Vector3(doorX, 1.54, 4.15);
      const lookTarget = new THREE.Vector3(doorX, 1.45, 0);
      camera.position.lerp(targetPos, dt * 4.5);
      camera.lookAt(lookTarget);
      return;
    }

    // Desktop camera stays completely stationary during hover so unhovered doors remain still
    camera.position.set(0, 1.56, 5.55);
    camera.lookAt(0, 1.48, 0);
  });

  return (
    <>
      <color attach="background" args={['#14161D']} />
      <fog attach="fog" args={['#14161D', 12, 26]} />

      <ambientLight intensity={0.62} color="#EAE3D6" />
      <hemisphereLight args={['#E0DBD0', '#181A22', 0.6]} />
      <directionalLight
        position={[4.5, 7, 6]}
        intensity={1.25}
        color="#F6F0E4"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={5}
        shadow-camera-bottom={-1}
      />
      <directionalLight position={[-5, 4, 4]} intensity={0.52} color="#BCC7D6" />

      <Environment resolution={128} environmentIntensity={0.42}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#F4EDE0"
          scale={[10, 4, 1]}
          position={[0, 5, 5]}
          target={[0, 1.5, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#A6B4C4"
          scale={[6, 6, 1]}
          position={[-6, 3, 4]}
          target={[0, 1.5, 0]}
        />
      </Environment>

      <mesh geometry={wallGeom} position={[0, 0, -0.34]} receiveShadow castShadow>
        <meshStandardMaterial color="#1B1D26" roughness={0.84} metalness={0.05} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} receiveShadow>
        <planeGeometry args={[38, 18]} />
        <meshStandardMaterial color="#161820" roughness={0.65} metalness={0.14} />
      </mesh>

      <ContactShadows
        position={[0, 0.005, 0.5]}
        opacity={0.55}
        scale={16}
        blur={2.1}
        far={4}
        color="#050608"
      />

      {doors.map((door, idx) => (
        <IndependentArchitecturalDoor
          key={door.id}
          door={door}
          index={idx}
          xPos={DOOR_X_POSITIONS[idx]}
          legendHovered={hoveredLegendIndex === idx}
          isOpening={openingIndex === idx}
          anyOpening={openingIndex !== null}
          woodMaps={woodMaps}
          onDirectHover={onDirectHover}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

interface ThreeDoorsSceneProps {
  doors: DoorConfig[];
  hoveredLegendIndex: number | null;
  openingIndex: number | null;
  focusedIndex: number;
  isCompactViewport: boolean;
  onDirectHover: (index: number | null) => void;
  onSelect: (door: DoorConfig, index: number) => void;
}

export function ThreeDoorsScene(props: ThreeDoorsSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 1.56, 5.55], fov: 39, near: 0.1, far: 40 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <DoorsSceneContent {...props} />
    </Canvas>
  );
}
