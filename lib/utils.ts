import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getColorsFromText(text: string) {
  // deterministic hex based on name length
  const len = Math.max(1, text.length);
  const hash = (len * 2654435761) >>> 0; // spread bits deterministically
  const color_one = (hash & 0xffffff).toString(16).padStart(6, "0");
  const color_two = (((hash >>> 8) | (hash << 24)) & 0xffffff)
    .toString(16)
    .padStart(6, "0");

  const color1 = `#${color_one}`;
  const color2 = `#${color_two}`;
  const linear_gradient = `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;

  return { color1, color2, linear_gradient };
}

export const getNameInitials = (name: string) => {
  const initials = name
    .split(" ")
    .map((s) => s.charAt(0))
    .slice(0, 2)
    .join("");
  return initials.toUpperCase();
};
