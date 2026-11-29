"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram, X } from "lucide-react";
import { instaPosts } from "@/lib/instagram";
import { ParallaxImage } from "./MotionImage";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function InstagramFeed() {
  const [index, setIndex] = useState<number | null>(null);
  const current = index !== null ? instaPosts[index] : null;

  const prev = () => setIndex((i) => (i === null ? i : (i - 1 + instaPosts.length) % instaPosts.length));
  const next = () => setIndex((i) => (i === null ? i : (i + 1) % instaPosts.length));

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <section id="instagram" className="section relative bg-[#120f0e] text-cream" aria-labelledby="ig-title">
      <div className="container">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-terracota-light">
              <Instagram className="h-4 w-4" aria-hidden /> @{site.instagram.handle}
            </p>
            <h2 id="ig-title" className="mt-5">
              <span className="display block text-6xl text-cream md:text-8xl">Lo que pasa</span>
              <span className="accent block text-4xl text-terracota-light md:text-5xl">en nuestra mesa.</span>
            </h2>
            <p className="mt-4 max-w-lg text-cream/65">
              Lanzamientos, platos del día y momentos compartidos. Seguinos y etiquetanos en tus
              fotos para aparecer acá.
            </p>
          </div>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white hover:opacity-90"
          >
            <Instagram className="h-4 w-4" aria-hidden />
            Seguir en Instagram
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {instaPosts.map((post, i) => (
            <motion.button
              key={post.id}
              type="button"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-charcoal-800"
              aria-label={`Ver publicación: ${post.caption}`}
            >
              <ParallaxImage
                src={post.image}
                alt={post.alt}
                sizes="(max-width: 768px) 50vw, 300px"
                strength={i % 2 === 0 ? 8 : 12}
                className="absolute inset-0"
                imgClassName="transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent p-4 text-left opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <p className="line-clamp-2 text-sm">{post.caption}</p>
              </div>
              <Instagram
                className="absolute right-3 top-3 h-5 w-5 text-white/90 drop-shadow"
                aria-hidden
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Publicación de Instagram"
          >
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-cream text-charcoal md:grid-cols-[1.3fr_1fr]"
            >
              <div className="relative aspect-square bg-charcoal md:aspect-auto md:min-h-[520px]">
                <Image src={current.image} alt={current.alt} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
              </div>
              <div className="flex flex-col p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-tr from-[#F77737] via-[#E1306C] to-[#833AB4] p-[2px]">
                      <span className="grid h-full w-full place-items-center rounded-full bg-charcoal font-serif text-sm font-bold text-cream">
                        G
                      </span>
                    </span>
                    <span className="text-sm font-semibold">{site.instagram.handle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIndex(null)}
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200"
                    aria-label="Cerrar"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <p className="mt-6 flex-1 text-lg leading-relaxed">{current.caption}</p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <div className="flex gap-2">
                    <button type="button" onClick={prev} className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 hover:bg-cream-200" aria-label="Anterior">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={next} className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 hover:bg-cream-200" aria-label="Siguiente">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                  <a href={current.href} target="_blank" rel="noopener noreferrer" className="btn-dark">
                    Ver en Instagram <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
