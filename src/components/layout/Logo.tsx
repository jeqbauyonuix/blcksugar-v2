import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";

export default function Logo() {
  return (
    <Link href="/#home" className="brand" aria-label={`${site.name} home`}>
      <Image
        alt={site.name}
        src="/images/brand/blck-sugar-logo.png"
        width={700}
        height={660}
        sizes="(max-width: 700px) 66px, (max-width: 1440px) 11vw, 158px"
        quality={90}
      />
    </Link>
  );
}
