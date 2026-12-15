import containerStacks from "@/assets/images/container-stacks.jpg";
import craneLoading from "@/assets/images/crane-loading.jpg";
import craneStack from "@/assets/images/crane-stack.jpg";
import heroPort from "@/assets/images/hero-port.jpg";
import portCranes from "@/assets/images/port-cranes.jpg";
import portSunset from "@/assets/images/port-sunset.jpg";
import shipDock from "@/assets/images/ship-dock.jpg";
import type { ImageKey, StockImage } from "@/lib/types";

/**
 * Central image registry.
 *
 * All photographs are ILLUSTRATIVE stock images (free Unsplash License —
 * commercial use permitted). None show H.H. Marine work or Nigerian ports, so
 * any caption must say "Illustrative". Replace with genuine company
 * photographs when supplied: drop the file into src/assets/images and update
 * the import here — every page picks it up. Astro converts and resizes them to
 * AVIF/WebP at build time.
 */
export const images: Record<ImageKey, StockImage> = {
  heroPort: {
    src: heroPort,
    alt: "Container ship being loaded by gantry cranes at a busy port at dusk",
    credit: "Timelab / Unsplash",
    page: "https://unsplash.com/photos/container-ship-at-industrial-port-yx20mpDyr2I",
  },
  portCranes: {
    src: portCranes,
    alt: "Aerial view of a container terminal and gantry cranes at night",
    credit: "Timelab / Unsplash",
    page: "https://unsplash.com/photos/shipping-port-with-containers-and-cranes-sWOvgOOFk1g",
  },
  craneLoading: {
    src: craneLoading,
    alt: "Gantry crane lifting a container onto a vessel",
    credit: "Sorin Basangeac / Unsplash",
    page: "https://unsplash.com/photos/crane-loads-cargo-containers-onto-a-ship-WdQevQ2nlh4",
  },
  containerStacks: {
    src: containerStacks,
    alt: "Rows of stacked shipping containers in a container yard",
    credit: "Fejuz / Unsplash",
    page: "https://unsplash.com/photos/a-large-amount-of-containers-are-stacked-on-top-of-each-other-q6j5mSRpi50",
  },
  shipDock: {
    src: shipDock,
    alt: "Container vessel berthed beneath large quayside cranes",
    credit: "Nathan Cima / Unsplash",
    page: "https://unsplash.com/photos/a-large-cargo-ship-at-a-dock-MHXJ9p64Jw8",
  },
  portSunset: {
    src: portSunset,
    alt: "Truck moving a container through a terminal at sunset",
    credit: "Haris Illahi / Unsplash",
    page: "https://unsplash.com/photos/shipping-containers-stacked-at-a-busy-port-at-sunset-fT4SwA83jH4",
  },
  craneStack: {
    src: craneStack,
    alt: "Crane above a stack of shipping containers under a blue sky",
    credit: "taro ohtani / Unsplash",
    page: "https://unsplash.com/photos/a-crane-is-on-top-of-a-large-stack-of-containers-5T5zmIqs0AM",
  },
};
