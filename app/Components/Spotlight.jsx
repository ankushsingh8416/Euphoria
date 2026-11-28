import Image from "next/image";
import Link from "next/link";

const categories = [
  { id: 1, name: "READY TO SHIP", imagePath: "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format", route: "/women" },
  { id: 2, name: "MODERN HEIRLOOMS", imagePath: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format", route: "/jewelry" },
  { id: 3, name: "TIMELESS REDS", imagePath: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format", route: "/wedding" },
  { id: 4, name: "VEGAN ACCESSORIES", imagePath: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format", route: "/accessories" },
];

export default function Spotlight() {
  return (
    <div className="w-full mx-auto md:px-4 py-10 pt-0 pb-0 md:pt-10">
      <h2 className="text-center text-3xl md:text-4xl my-10 font-thin crimson green tracking-wider">
        IN THE SPOTLIGHT
      </h2>
      <div className="flex flex-wrap justify-center gap-x-4 md:gap-6">
        {categories.map((spotlight) => (
          <div key={spotlight.id} className="text-center w-[46%] lg:w-[23%] overflow-hidden group relative">
            <Link href={spotlight.route} className="block">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image
                  src={spotlight.imagePath}
                  alt={spotlight.name}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="text-white text-md tracking-wider uppercase">Shop Now</p>
                </div>
              </div>
            </Link>
            <h3 className="my-4 text-[.9rem]">{spotlight.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
