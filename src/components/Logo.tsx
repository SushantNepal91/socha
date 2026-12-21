import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="logo-mark" aria-label="Socha IT Solutions home">
      <img src="/projects/Page.png" alt="Socha IT Solutions" width={100} height={100} style={{ marginTop: 15 }} />
    </Link>
  );
}
