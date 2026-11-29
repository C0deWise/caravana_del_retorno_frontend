import FooterCurve from "@/components/layout/FooterCurve";
import { MarqueeText } from "@/components/common/MarqueeText";

export default function ManagementFooter() {
  const copyrightLabel = `© ${new Date().getFullYear()} All rights reserved | Caravana del retorno, Florencia, Cauca | Made with love by C0deWise`;

  return (
    <footer className="w-full shrink-0 z-30">
      <div className="bg-primary relative h-5 sm:h-6 flex items-end justify-start px-3 sm:px-6 pb-0">
        <FooterCurve />
        <div className="w-full overflow-hidden flex items-end">
          <MarqueeText
            text={copyrightLabel}
            className="text-text-inverse text-[10px] sm:text-xs font-light leading-none py-0!"
          />
        </div>
      </div>
    </footer>
  );
}
