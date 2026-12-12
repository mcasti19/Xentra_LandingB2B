import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white/60">
      <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-4 px-4 py-8 text-center text-xs sm:px-6 lg:px-12 lg:text-sm md:flex-row md:text-left">
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
          <Image src="/brand/xentra-simbolo-color.svg" alt="" width={28} height={18} className="h-5 w-auto" />
          <span>
            Xentra CRM Platform · Un producto y servicio de{" "}
            <b className="text-white/90">SkyWeb Agency</b>
          </span>
        </div>
        <span>[EMAIL] · [WHATSAPP]</span>
      </div>
    </footer>
  );
}
