"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaArrowRight } from "react-icons/fa";

const HISTORY_KEY = "recentlyViewed";

export function getRecentlyViewed() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

export function trackView(id) {
  if (!id) return;
  const list = [id, ...getRecentlyViewed().filter((x) => x !== id)].slice(0, 12);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
}

/**
 * Dynamic recommendations from /api/recommendations.
 * seedIds: products the shopper is engaging with right now (current product, cart items).
 * useHistory: also seed with recently viewed products.
 * trendingTitle: heading used when there's nothing to personalize from.
 */
export default function Recommendations({
  title,
  trendingTitle = title,
  seedIds = [],
  excludeIds = [],
  useHistory = false,
  limit = 8,
  ctaHref,
  ctaLabel = "SHOP THE COLLECTION",
}) {
  const [state, setState] = useState({ loading: true, items: [], strategy: null });
  const seedKey = seedIds.join(",");
  const excludeKey = excludeIds.join(",");

  useEffect(() => {
    const seeds = [...new Set([...seedIds, ...(useHistory ? getRecentlyViewed() : [])])];
    const qs = new URLSearchParams({ seed: seeds.slice(0, 20).join(","), exclude: excludeKey, limit });
    const ctrl = new AbortController();
    fetch(`/api/recommendations?${qs}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText))))
      .then((data) => setState({ loading: false, ...data }))
      .catch((e) => e.name !== "AbortError" && setState({ loading: false, items: [], strategy: null }));
    return () => ctrl.abort();
    // seedIds/excludeIds are compared by value via their joined keys
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedKey, excludeKey, useHistory, limit]);

  if (!state.loading && state.items.length === 0) return null;

  return (
    <section className="p-4 lg:px-8 my-8" aria-label={title}>
      <h2 className="text-center text-3xl md:text-4xl my-8 font-thin crimson green tracking-wider uppercase">
        {state.strategy === "trending" ? trendingTitle : title}
      </h2>

      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={16}
        breakpoints={{ 0: { slidesPerView: 2 }, 1024: { slidesPerView: 4 } }}
        className="product-slider"
      >
        {state.loading
          ? Array.from({ length: 4 }, (_, i) => (
              <SwiperSlide key={i}>
                <div className="mb-8">
                  <div className="aspect-[4/5] rounded-md animate-pulse bg-gray-200" />
                  <div className="h-4 w-3/4 mt-4 animate-pulse bg-gray-200" />
                  <div className="h-4 w-1/3 mt-2 animate-pulse bg-gray-200" />
                </div>
              </SwiperSlide>
            ))
          : state.items.map((p) => (
              <SwiperSlide key={p._id}>
                <Link
                  href={{ pathname: `/productdetails/${p.page}/${p.title}`, query: { id: p._id } }}
                  className="group block mb-8"
                >
                  <div className="relative overflow-hidden aspect-[4/5] bg-gray-100">
                    <img
                      src={p.images?.[0]?.defaultImage}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {p.images?.[1]?.hoverImage && (
                      <img
                        src={p.images[1].hoverImage}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 text-sm font-medium uppercase truncate relative">
                    {p.title}
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#B18E35] transition-all duration-500 group-hover:w-full" />
                  </h3>
                  <p className="text-gray-600 mt-1">₹{p.price?.toLocaleString("en-IN")}</p>
                </Link>
              </SwiperSlide>
            ))}
      </Swiper>

      {ctaHref && (
        <div className="text-center my-6">
          <Link
            href={ctaHref}
            className="group inline-flex items-center text-[#1E381E] px-8 py-3 border border-[#1E381E] hover:bg-[#1E381E] hover:text-white transition duration-300"
          >
            {ctaLabel}
            <FaArrowRight className="ml-2 transition-all group-hover:ml-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
