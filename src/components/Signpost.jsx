import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Shape } from "three";

const camera = { position: [0, 0, 14], left: -4, right: 4, top: 4, bottom: -4 };
const ease = (value) => 1 - (1 - MathUtils.clamp(value, 0, 1)) ** 3;

function plate(inset, depth, bevelSize) {
  const shape = new Shape();
  const left = -2.84 + inset;
  const edge = 0.486 - inset;
  const corner = 2.28 - inset * 0.4;
  const tip = 2.91 - inset * 1.55;
  shape.moveTo(left, 0.11 - edge);
  shape.quadraticCurveTo(left, -edge, left + 0.11, -edge);
  shape.lineTo(corner - 0.05, -edge);
  shape.quadraticCurveTo(corner, -edge, corner + 0.05, 0.04 - edge);
  shape.lineTo(tip - 0.06, -0.055);
  shape.quadraticCurveTo(tip + 0.01, 0, tip - 0.06, 0.055);
  shape.lineTo(corner + 0.05, edge - 0.04);
  shape.quadraticCurveTo(corner, edge, corner - 0.05, edge);
  shape.lineTo(left + 0.11, edge);
  shape.quadraticCurveTo(left, edge, left, edge - 0.11);
  shape.closePath();
  return [
    shape,
    {
      depth,
      bevelSize,
      bevelThickness: bevelSize,
      bevelSegments: 3,
      curveSegments: 5,
    },
  ];
}

const backing = plate(0, 0.15, 0.036);
const trim = plate(0.02, 0.035, 0.019);
const panel = plate(0.072, 0.025, 0.016);
const copper = {
  color: "#ff7827",
  metalness: 0.63,
  roughness: 0.29,
  emissive: "#ff5000",
  emissiveIntensity: 0.22,
};

function Collar({ height, radius, position, orange = false }) {
  return (
    <mesh position={[0, position, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, height, 48]} />
      <meshStandardMaterial
        {...(orange
          ? copper
          : { color: "#343335", metalness: 0.76, roughness: 0.32 })}
      />
    </mesh>
  );
}

function Board({ direction, boardRef, trimRef }) {
  return (
    <group ref={boardRef}>
      <group scale-x={direction}>
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={backing} />
          <meshStandardMaterial
            color="#3d3029"
            metalness={0.78}
            roughness={0.34}
          />
        </mesh>
        <mesh position-z={0.18}>
          <extrudeGeometry args={trim} />
          <meshStandardMaterial ref={trimRef} {...copper} />
        </mesh>
        <mesh position-z={0.216} receiveShadow>
          <extrudeGeometry args={panel} />
          <meshStandardMaterial
            color="#252527"
            metalness={0.56}
            roughness={0.57}
          />
        </mesh>
        {[-2.63, 2.45].map((position) => (
          <group key={position} position={[position, 0, 0.26]}>
            <mesh scale={[1, 1, 0.44]} castShadow>
              <sphereGeometry args={[0.067, 16, 10]} />
              <meshStandardMaterial
                color="#c6b8ab"
                metalness={0.72}
                roughness={0.22}
              />
            </mesh>
            <mesh position-z={0.029} rotation-z={position}>
              <boxGeometry args={[0.071, 0.016, 0.004]} />
              <meshStandardMaterial color="#100c0a" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function Model({
  services,
  buttons,
  pointer,
  hover,
  selected,
  reduced,
  visible,
  setReady,
  fail,
}) {
  const post = useRef(null);
  const light = useRef(null);
  const boards = useRef([]);
  const trims = useRef([]);
  const elapsed = useRef(0);
  const gl = useThree((state) => state.gl);
  const emphasis = useMemo(() => services.map(() => 0), [services]);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", fail);
    return () => canvas.removeEventListener("webglcontextlost", fail);
  }, [gl, fail]);

  useFrame(({ size }, delta) => {
    if (!visible) return;
    if (!elapsed.current) setReady(true);
    elapsed.current += Math.min(delta, 0.065);
    const time = reduced ? 3 : elapsed.current;
    const damp = (from, to) =>
      reduced ? to : MathUtils.damp(from, to, 10, delta);
    const rig = post.current;
    rig.position.y =
      (ease(time / 0.86) - 1) * 8 +
      (reduced ? 0 : 0.036 * Math.sin(time * 1.45));
    rig.rotation.y = damp(rig.rotation.y, pointer.current[0] * 0.24);
    rig.rotation.x = damp(rig.rotation.x, pointer.current[1] * 0.15);
    light.current.position.x = 5 * Math.sin(time * 0.55);
    boards.current.forEach((board, index) => {
      const button = buttons.current[index];
      if (!button) return;
      const direction = index % 2 ? -1 : 1;
      const enter = ease((time - 0.46 - index * 0.14) / 0.72);
      const strength = (emphasis[index] = damp(
        emphasis[index],
        hover === index || selected === index ? 1 : 0,
      ));
      const angle = MathUtils.degToRad(services[index].angle);
      board.visible = enter > 0;
      board.scale.setScalar(Math.max(0.001, enter) * (1 + strength * 0.055));
      board.position.set(
        direction * 0.75,
        2.71 - index * 1.35,
        0.53 + strength * 0.56,
      );
      board.rotation.set(
        -0.11 + 0.07 * strength,
        direction *
          ((0.25 + index * 0.014) * (1 - strength * 0.92) + (1 - enter) * 1.2),
        -angle * (1 - strength * 0.76),
        "ZYX",
      );
      trims.current[index].emissiveIntensity = 0.36 + strength * 0.85;
      board.updateWorldMatrix(true, false);
      const matrix = board.matrixWorld.elements;
      const unit = size.width / 8;
      const left = (matrix[12] + matrix[8] * 0.26) * unit;
      const top = -(matrix[13] + matrix[9] * 0.26) * unit;
      button.style.transform = `translate(${left}px,${top}px) matrix(${matrix[0]},${-matrix[1]},${-matrix[4]},${matrix[5]},0,0)`;
    });
  });
  return (
    <>
      <hemisphereLight args={["#fff7ec", "#b58c78", 1.25]} />
      <directionalLight
        position={[-5, 1, 7]}
        intensity={1.9}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0003}
      />
      <directionalLight
        position={[-5, 1, -2]}
        color="#fff2db"
        intensity={2.2}
      />
      <directionalLight position={[4, 2, -3]} color="#ff772a" intensity={5} />
      <pointLight
        ref={light}
        position={[0, 3, 4]}
        intensity={23}
        color="#fff4e8"
      />
      <pointLight position={[-3, -2, 2]} intensity={10} color="#ff7126" />
      <group ref={post} position-y={-8}>
        <Collar height={9} radius={0.18} position={-0.86} />
        <Collar height={0.1} radius={0.21} position={3.59} orange />
        <mesh position-y={3.65} scale-y={0.53}>
          <sphereGeometry args={[0.207, 32, 16]} />
          <meshStandardMaterial
            color="#424242"
            metalness={0.76}
            roughness={0.28}
          />
        </mesh>
        {services.map(({ name }, index) => (
          <group key={name}>
            <Collar
              position={2.71 - index * 1.35}
              radius={0.231}
              height={1.18}
              orange
            />
            <mesh position={[0, 2.71 - index * 1.35, 0.37]} castShadow>
              <boxGeometry args={[0.32, 0.43, 0.56]} />
              <meshStandardMaterial {...copper} />
            </mesh>
            <Board
              direction={index % 2 ? -1 : 1}
              boardRef={(node) => {
                boards.current[index] = node;
              }}
              trimRef={(node) => {
                trims.current[index] = node;
              }}
            />
          </group>
        ))}
      </group>
    </>
  );
}

export default function Signpost(props) {
  return (
    <Canvas
      style={{ position: "absolute", inset: 0 }}
      orthographic
      camera={camera}
      shadows
      dpr={[1, 1.6]}
      frameloop={props.visible && !props.reduced ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <Model {...props} />
    </Canvas>
  );
}
