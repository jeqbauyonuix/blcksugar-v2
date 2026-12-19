import Image from "next/image";
import Button from "@/components/ui/Button";

export default function CafeExperience() {
  return (
    <section
      id="our-story"
      aria-labelledby="story-title"
      className="story relative isolate overflow-hidden text-white"
    >
      <Image
        src="/images/lifestyle/cafe-interior.webp"
        alt="Warm pendant lights, upholstered seating and wooden tables by the café windows"
        fill
        sizes="(max-width: 700px) 900px, (max-width: 1440px) 94vw, 1350px"
        className="-z-10 object-cover"
        quality={85}
      />
      <h2 id="story-title">
        More than a<br />
        coffee run.
      </h2>
      <p>
        A cozy space in Cabuyao for everyday catch-ups, coffee dates, casual
        hangouts, and good food with good company.
      </p>
      <Button href="#visit" light>
        Visit us
      </Button>
    </section>
  );
}
