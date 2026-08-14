import { Cylinder } from "@react-three/drei";

export default function HexFloor() {
  const hexes = [];

  const rows = 10;
  const cols = 10;
  const spacing = 0.62;

  for (let row = -rows; row <= rows; row++) {
    for (let col = -cols; col <= cols; col++) {
      const x =
        col * spacing +
        (row % 2 === 0 ? 0 : spacing / 2);

      const z = row * spacing * 0.87;

      if (Math.sqrt(x * x + z * z) > 5.7) continue;

      hexes.push(
        <Cylinder
          key={`${row}-${col}`}
          args={[0.28, 0.28, 0.02, 6]}
          rotation={[Math.PI / 2, 0, 0]}
          position={[x, 0.012, z]}
        >
          <meshStandardMaterial
            color="#24242C"
            metalness={0.95}
            roughness={0.35}
          />
        </Cylinder>
      );
    }
  }

  return <group>{hexes}</group>;
}