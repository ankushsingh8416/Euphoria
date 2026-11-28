import { FaArrowRight } from "react-icons/fa";

// Text overlay for full-bleed photo banners.
export default function BannerCopy({ eyebrow, title, text, cta }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/40 px-6 text-center text-white">
      <div className="max-w-2xl">
        {eyebrow && <p className="text-xs md:text-sm tracking-[0.3em] uppercase mb-4">{eyebrow}</p>}
        <h2 className="crimson text-4xl md:text-6xl font-thin tracking-wider mb-4">{title}</h2>
        {text && <p className="text-sm md:text-base mb-8 opacity-90">{text}</p>}
        {cta && (
          <span className="group inline-flex items-center px-8 py-3 border border-white hover:bg-white hover:text-[#1E381E] transition duration-300 text-sm tracking-wider uppercase">
            {cta}
            <FaArrowRight className="ml-2 transition-all group-hover:ml-4" />
          </span>
        )}
      </div>
    </div>
  );
}
