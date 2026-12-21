import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="logo-mark flex items-center gap-3" aria-label="Socha IT Solutions home">
      <img src="/projects/hello.jpg" alt="Socha IT Solutions" width={65} height={65} />

      <div className="flex flex-col leading-none">
        <span style={{fontFamily: "Space Grotesk", fontSize: "50px", fontWeight: 700, color: "#400264", letterSpacing: "- 5px"}}>
  Socha
</span>
        <span className="font-['Space_Grotesk'] text-[15px] font-semibold tracking-[0.2em] mt-1 ml-2" style={{ color: "#400264" }}>
          IT SOLUTIONS
        </span>
      </div>
    </Link>
  );
}