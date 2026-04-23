import headphones from "@/assets/p-headphones.jpg";
import watch from "@/assets/p-watch.jpg";
import sweater from "@/assets/p-sweater.jpg";
import bag from "@/assets/p-bag.jpg";
import chair from "@/assets/p-chair.jpg";
import lamp from "@/assets/p-lamp.jpg";
import keyboard from "@/assets/p-keyboard.jpg";
import sunglasses from "@/assets/p-sunglasses.jpg";

const map: Record<string, string> = {
  "/src/assets/p-headphones.jpg": headphones,
  "/src/assets/p-watch.jpg": watch,
  "/src/assets/p-sweater.jpg": sweater,
  "/src/assets/p-bag.jpg": bag,
  "/src/assets/p-chair.jpg": chair,
  "/src/assets/p-lamp.jpg": lamp,
  "/src/assets/p-keyboard.jpg": keyboard,
  "/src/assets/p-sunglasses.jpg": sunglasses,
};

export function resolveProductImage(url: string): string {
  if (!url) return "";
  return map[url] ?? url;
}
