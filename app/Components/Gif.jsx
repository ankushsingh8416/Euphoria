"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Gif = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <>
      {visible && (
        <motion.div
          data-scroll-ignore // ✅ Prevent Locomotive from modifying this component
          initial={{ x: "-100vw" }}
          animate={{ x: 0 }}
          exit={{ x: "-100vw" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="fixed z-50 h-44 md:h-52 bottom-2 left-4"
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            aria-label="Close"
            className="absolute z-10 -top-2 -right-2 bg-gray-800 text-white p-1.5 rounded-full"
          >
            <X size={18} />
          </button>

          {/* GIF */}
          <Link href={"/sale"}>
            <div className="relative h-full aspect-[3/2] overflow-hidden rounded-lg shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=400&fit=crop&crop=faces,entropy&q=80&auto=format"
                alt="The Sale is on"
                fill
                sizes="300px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center">
                <span className="crimson text-3xl tracking-wider">THE SALE</span>
                <span className="text-xs tracking-[0.25em] mt-1">SHOP NOW</span>
              </div>
            </div>
          </Link>
        </motion.div>
      )}
    </>
  );
};

export default Gif;
