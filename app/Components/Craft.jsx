import Image from "next/image";
import Link from "next/link";
import BannerCopy from "./BannerCopy";

const photo = "https://images.unsplash.com/photo-1600166898405-da9535204843";

const Craft = () => (
  <div className="mx-auto py-10 pt-0 pb-0 md:pt-10">
    <h2 className="text-center text-3xl md:text-4xl my-10 font-thin crimson green tracking-wider">
      CRAFTS OF INDIA
    </h2>
    <Link href="/wedding" className="relative block w-full h-[500px] lg:h-[650px]">
      <Image
        src={`${photo}?w=1920&h=1000&fit=crop&q=80&auto=format`}
        alt="Hand-woven textile with gold zari motifs"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <BannerCopy
        eyebrow="Heritage Craft"
        title="Woven by Master Artisans"
        text="Zari, block print and handloom traditions, kept alive in every piece."
        cta="Discover the Craft"
      />
    </Link>
  </div>
);

export default Craft;
