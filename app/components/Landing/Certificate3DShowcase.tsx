"use client";

import { useState, useRef, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ZoomIn, ShieldCheck, Maximize2 } from "lucide-react";
import type { Project } from "../../../types";
import CertificateViewer from "@/components/portfolio/ui/CertificateViewer";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Certificate3DCardProps {
  item: Project;
  index: number;
  total: number;
  onClick: () => void;
}

export function Certificate3DCard({
  item,
  index,
  total,
  onClick,
}: Certificate3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      // ±11 deg tilt range: smooth, realistic, not disorienting
      const rotY = (px - 0.5) * 22;
      const rotX = (0.5 - py) * 22;

      setTilt({
        rotX: Number(rotX.toFixed(2)),
        rotY: Number(rotY.toFixed(2)),
      });

      setGlare({
        x: Number((px * 100).toFixed(1)),
        y: Number((py * 100).toFixed(1)),
        opacity: 0.22,
      });
    },
    [shouldReduceMotion],
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotX: 0, rotY: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  const transformStyle = shouldReduceMotion
    ? undefined
    : {
        transform: `perspective(1000px) rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) translateY(${
          isHovered ? -8 : 0
        }px) scale3d(${isHovered ? 1.02 : 1}, ${isHovered ? 1.02 : 1}, 1)`,
        transformStyle: "preserve-3d" as const,
        transition: isHovered
          ? "transform 0.12s ease-out, box-shadow 0.25s ease"
          : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease",
      };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.35),
        ease: EASE,
      }}
      className="w-full"
    >
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={`View certificate: ${item.title}`}
        style={transformStyle}
        className={`group relative w-full rounded-2xl cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 p-3.5 sm:p-4 bg-gradient-to-b from-[#14161c] via-[#0d0e12] to-[#07080a] border transition-colors select-none ${
          isHovered
            ? "border-[#444444] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.95),0_0_35px_-5px_rgba(255,255,255,0.08)]"
            : "border-white/10 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.75)]"
        }`}
      >
        {/* Specular lighting reflection (tracks cursor in 3D) */}
        {!shouldReduceMotion && (
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 z-30"
            style={{
              background: `radial-gradient(circle 380px at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, ${glare.opacity}), transparent 70%)`,
              mixBlendMode: "screen",
            }}
          />
        )}

        {/* Top header plate */}
        <div
          className="flex items-center justify-between gap-2 mb-3"
          style={
            !shouldReduceMotion
              ? { transform: "translateZ(18px)" }
              : undefined
          }
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono tracking-wider uppercase text-neutral-300">
            <ShieldCheck className="w-3.5 h-3.5 text-neutral-200" />
            <span>Verified</span>
          </div>
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* 3D Framed Certificate Matting */}
        <div
          className="relative w-full aspect-[4/3] sm:aspect-[1.38/1] rounded-xl overflow-hidden bg-[#060709] border border-white/[0.08] flex items-center justify-center p-2.5 sm:p-3"
          style={
            !shouldReduceMotion
              ? {
                  transform: "translateZ(24px)",
                  boxShadow: "inset 0 3px 12px rgba(0, 0, 0, 0.7)",
                }
              : undefined
          }
        >
          {/* Subtle paper grid/matting vignette */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04),transparent_75%)]" />

          {/* Actual Certificate Image - 100% UNTOUCHED ASPECT RATIO (NEVER CROPPED) */}
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain drop-shadow-[0_6px_20px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.03]"
              priority={index < 3}
            />
          </div>

          {/* Glass sheen highlight */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]" />

          {/* Quick zoom badge on hover */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px] pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900/90 text-white border border-white/20 text-xs font-semibold tracking-wide shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <ZoomIn className="w-3.5 h-3.5" />
              Preview
            </span>
          </div>
        </div>

        {/* Lower Info Plate */}
        <div
          className="mt-3.5 space-y-1.5"
          style={
            !shouldReduceMotion
              ? { transform: "translateZ(20px)" }
              : undefined
          }
        >
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm sm:text-base font-bold text-white tracking-tight line-clamp-1 group-hover:text-white transition-colors">
              {item.title}
            </h4>
            <Maximize2 className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white shrink-0 mt-1 transition-colors" />
          </div>
          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

interface CertificateLightboxProps {
  items: Project[];
  currentIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function CertificateLightbox({
  items,
  currentIndex,
  onClose,
  onSelectIndex,
}: CertificateLightboxProps) {
  const count = items.length;

  const viewerItems = items.map((item) => ({
    id: item.id,
    title: item.title,
    image: item.image,
    alt: item.title,
    description: item.description,
    kicker: 'Certificate',
    downloadSrc: item.image,
    href: item.href,
  }));

  return (
    <CertificateViewer
      open
      items={viewerItems}
      index={currentIndex}
      onClose={onClose}
      onStep={(direction) => onSelectIndex((currentIndex + direction + count) % count)}
      onSelectIndex={onSelectIndex}
    />
  );
}

interface CertificateShowcaseProps {
  certificates: Project[];
}

export default function CertificateShowcase({
  certificates,
}: CertificateShowcaseProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <div className="space-y-6">
      {/* 3D Certificate Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {certificates.map((cert, i) => (
          <Certificate3DCard
            key={cert.id}
            item={cert}
            index={i}
            total={certificates.length}
            onClick={() => setSelectedIndex(i)}
          />
        ))}
      </div>

      {/* Interactive Lightbox Preview - portaled to body to escape transformed ancestors */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedIndex !== null && (
              <CertificateLightbox
                items={certificates}
                currentIndex={selectedIndex}
                onClose={() => setSelectedIndex(null)}
                onSelectIndex={setSelectedIndex}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
