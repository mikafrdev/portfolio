import Image from "next/image";
import Link from "next/link";

export function SiteLogo() {
  return (
    <Link href="/" aria-label="Accueil">
      <Image
        src="/next.svg"
        alt="Mon logo"
        width={394}
        height={80}
        className="h-8 w-auto invert"
        priority
      />
    </Link>
  );
}
