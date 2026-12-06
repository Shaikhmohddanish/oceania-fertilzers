"use client";

import type { ReactNode } from "react";
import { Dialog } from "@/components/ui/Dialog";

/** One result in full, opened from its card: the comparison to drag, the products, the place and the farmer's details. */
export function GalleryDialog({ title, detail, onClose }: { title: string | null; detail: ReactNode; onClose: () => void }) {
  return (
    <Dialog open={title !== null} onClose={onClose} label={`${title ?? ""} result`} className="dialog--result">
      {detail}
    </Dialog>
  );
}
