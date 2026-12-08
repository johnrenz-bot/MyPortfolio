"use client";

import CertificateViewer, {
  type CertificateViewerItem,
} from "@/components/portfolio/ui/CertificateViewer";
import { MEDIA } from "../data";

/* GDG lightbox — thin adapter over the shared fullscreen CertificateViewer. */

const ITEMS: CertificateViewerItem[] = MEDIA.map((item) => ({
  id: item.id,
  title: item.caption,
  image: item.src,
  alt: item.alt,
  description: item.note,
  kicker: item.group,
  downloadSrc: item.src,
}));

export default function Lightbox({
  index,
  onClose,
  onStep,
  onSelectIndex,
}: {
  index: number;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
  onSelectIndex?: (index: number) => void;
}) {
  return (
    <CertificateViewer
      open
      items={ITEMS}
      index={index}
      onClose={onClose}
      onStep={onStep}
      onSelectIndex={onSelectIndex}
    />
  );
}
