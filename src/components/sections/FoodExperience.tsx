import Image from "next/image";
import Button from "@/components/ui/Button";

export default function FoodExperience() {
  return (
    <section className="food relative" aria-labelledby="food-title">
      <div className="relative z-1">
        <h2 id="food-title">
          Good food.
          <br />
          Better moods.
        </h2>
        <p>
          Satisfying meals and comforting drinks that make any moment feel a
          little more special.
        </p>
        <Button href="/menu" />
      </div>
      <Image
        src="/images/lifestyle/food-experience.webp"
        width={1672}
        height={940}
        alt="Creamy pasta, a grilled sandwich and an iced BLCK SUGAR latte"
        sizes="(max-width: 700px) 100vw, (max-width: 1440px) 64vw, 922px"
        quality={85}
      />
    </section>
  );
}
