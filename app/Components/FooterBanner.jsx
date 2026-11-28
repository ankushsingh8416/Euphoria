import Image from "next/image";
import Link from "next/link";
import BannerCopy from "./BannerCopy";

const photo = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d";

const FooterBanner = () => (
  <div className="w-full ship mx-auto py-10 pt-0 pb-0 md:pt-6">
    <Link href="/women" className="relative block w-full h-full">
      <Image
        src={`${photo}?w=1920&h=1080&fit=crop&q=80&auto=format`}
        alt="Curated rail of new-season pieces"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <BannerCopy
        eyebrow="New Season"
        title="Made to Be Treasured"
        text="Timeless silhouettes in natural fabrics, crafted to stay with you for years."
        cta="Explore the Collection"
      />
    </Link>
  </div>
);

export default FooterBanner;
