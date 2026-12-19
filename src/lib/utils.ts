import { site } from "@/content/site";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Returns a resized, compressed image URL. Unsplash/Pexels URLs get CDN
 * resize params; any other URL (e.g. /media/photo.jpg) is returned as-is.
 */
export function img(src: string, width: number, height?: number, quality = 70) {
  if (src.includes("images.unsplash.com")) {
    const base = src.split("?")[0];
    const h = height ? `&h=${height}` : "";
    return `${base}?auto=format&fit=crop&w=${width}${h}&q=${quality}`;
  }
  if (src.includes("images.pexels.com")) {
    const base = src.split("?")[0];
    const h = height ? `&h=${height}&fit=crop` : "";
    return `${base}?auto=compress&cs=tinysrgb&w=${width}${h}`;
  }
  return src;
}

/** Responsive srcSet for CDN images. */
export function srcSet(src: string, widths: number[], ratio?: number) {
  if (!src.includes("images.unsplash.com") && !src.includes("images.pexels.com")) return undefined;
  return widths
    .map((w) => `${img(src, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`)
    .join(", ");
}

export function whatsappLink(text: string = site.whatsappDefault) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function telLink() {
  return `tel:${site.contact.phone}`;
}

export function inr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function initials(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}
