import { CartButton, ProductControl } from "@/components/ui/Cart";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { menu } from "@/data/menu";
import { site } from "@/config/site";
import Button from "@/components/ui/Button";
import MenuFilter from "@/components/ui/MenuFilter";

function Products({ category }: { category: keyof typeof menu }) {
  const drinks = category === "Drinks";
  return (
    <ul
      aria-label={category}
      className={`products grid grid-cols-2 min-[701px]:grid-cols-4 ${drinks ? "drinks" : "meals"}`}
    >
      {menu[category].map(({ name, image, alt }) => (
        <li key={name}>
          <Image
            src={`/images/menu/${image}.webp`}
            alt={alt}
            width={drinks ? 648 : 704}
            height={drinks ? 648 : 512}
            sizes={
              drinks
                ? "(max-width: 700px) 50vw, (max-width: 1440px) 30vw, 430px"
                : "(max-width: 700px) 46vw, (max-width: 1440px) 25vw, 350px"
            }
            quality={85}
          />
          <h3>{name}</h3>
          <ProductControl name={name} />
        </li>
      ))}
    </ul>
  );
}

export default function MenuSection({ full = false }: { full?: boolean }) {
  return (
    <section
      id="menu"
      className="relative text-center"
      aria-labelledby="menu-title"
    >
      {full ? (
        <>
          <p className="eyebrow">More than just coffee.</p>
          <h1 id="menu-title">Our menu.</h1>
        </>
      ) : (
        <>
          <h2 id="menu-title">Find your flavor.</h2>
          <p className="intro mx-auto">
            From signature drinks to satisfying meals, there’s always something
            for your mood at BLCK SUGAR.
          </p>
        </>
      )}
      <MenuFilter
        full={full}
        drinks={
          <>
            {full && <h2>Drinks</h2>}
            <Products category="Drinks" />
          </>
        }
        food={
          <>
            {full && <h2>Food</h2>}
            <Products category="Food" />
          </>
        }
        pastries={
          <div className="pastries">
            <p>Ask us about today’s pastries.</p>
            <Button href={site.facebook} icon={MessageCircle}>
              Message us
            </Button>
          </div>
        }
      />
      <CartButton withLabel />
    </section>
  );
}
