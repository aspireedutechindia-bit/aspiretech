import type manifest from "@/lib/image-manifest.json";

/** Name of an image in assets/images (without extension). Typos fail the type-check. */
export type ImageName = keyof typeof manifest;

export type ImageRef = { name: ImageName; alt: string };
