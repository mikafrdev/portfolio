import Image from "next/image";
import Link from "next/link";

export function SiteLogo() {
  return (
    <Link href="/" aria-label="Accueil">
      <Image src="/next.svg" alt="Mon logo" width={120} height={32} priority />
    </Link>
  );
}
