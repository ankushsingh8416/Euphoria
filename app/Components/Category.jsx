// components/CategorySection.js
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { id: 1, name: 'SAREES', imagePath: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format' },
  { id: 2, name: 'LEHENGA SETS', imagePath: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format' },
  { id: 3, name: 'KURTA SETS', imagePath: 'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format' },
  { id: 4, name: 'CO-ORD SETS', imagePath: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop&crop=faces,entropy&q=80&auto=format' },
];
export default function Category() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pt-0 pb-0 md:pt-10">
      <h2 className="text-center text-3xl md:text-4xl my-10 font-thin  crimson green tracking-wider">SHOP BY CATEGORY</h2>
      <div className="flex flex-wrap justify-center gap-4 md:gap-6">
        {categories.map((category) => (
          <Link key={category.id} href="/women" passHref legacyBehavior>
            <a className="w-[46%] lg:w-[23%] block">
              <div className="shadow-md hover:shadow-lg transition-shadow duration-300 rounded-lg text-center overflow-hidden">
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={category.imagePath}
                    alt={category.name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-lg"
                  />
                </div>
                <h3 className="my-2 text-[.9rem]">{category.name}</h3>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
