import Image from "next/image";
import Link from "next/link";
import BannerCopy from "./BannerCopy";

const photo = "https://images.unsplash.com/photo-1441986300917-64674bd600d8";

const Ship = () => (
  <div className="w-full ship mx-auto py-10 pt-0 pb-0 md:pt-6">
    <Link href="/sale" className="relative block w-full h-full">
      <Image
        src={`${photo}?w=1920&h=1080&fit=crop&q=80&auto=format`}
        alt="Euphoria boutique interior"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <BannerCopy
        eyebrow="Ready to Ship"
        title="Dispatched Within 24 Hours"
        text="Our most-loved styles, packed and on their way the day you order."
        cta="Shop Ready to Ship"
      />
    </Link>
  </div>
);

export default Ship;
