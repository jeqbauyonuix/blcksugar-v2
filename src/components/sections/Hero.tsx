import Image from "next/image";
import Button from "@/components/ui/Button";

const sizes = "(max-width: 700px) 100vw, (max-width: 1440px) 59vw, 850px";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="headline">
      <div className="hero-copy relative">
        <p className="eyebrow">More than just coffee.</p>
        <h1 id="headline">
          A flavor for
          <br />
          every vibe.
        </h1>
        <p className="intro">
          Your go-to café in Cabuyao for great coffee, delicious food, and
          everyday good vibes.
        </p>
        <Button href="/menu" />
      </div>
      <picture>
        <source
          type="image/avif"
          srcSet="/images/hero/hero-448.avif 448w, /images/hero/hero-750.avif 750w, /images/hero/hero-1122.avif 1122w"
          sizes={sizes}
        />
        <Image
          className="hero-photo"
          src="/images/hero/hero-composition.webp"
          width={1122}
          height={1402}
          alt="BLCK SUGAR iced latte and matte black takeaway cup on a stone pedestal with roasted coffee beans"
          sizes={sizes}
          loading="eager"
          fetchPriority="high"
          quality={85}
        />
      </picture>
    </section>
  );
}
