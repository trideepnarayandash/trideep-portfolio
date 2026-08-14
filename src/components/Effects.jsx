import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

export default function Effects() {
  return (
    <EffectComposer>
      <Bloom
        intensity={1.0}
        luminanceThreshold={0}
        luminanceSmoothing={0.9}
        mipmapBlur
      />

      <Vignette
        eskil={false}
        offset={0.2}
        darkness={0.9}
      />
    </EffectComposer>
  );
}