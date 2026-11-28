
import Image from "next/image";

export default function ShowcaseScene() {
  return (
    <div
      className="showcase-scene-v2"
      role="img"
      aria-label="Glowing blue abstract digital orb"
    >
      <div className="showcase-orb__glow" />

      <Image
        src="/images/showcase-orb.png"
        alt=""
        width={582}
        height={582}
        priority
        className="showcase-orb__image"
        draggable={false}
      />
    </div>
  );
}
