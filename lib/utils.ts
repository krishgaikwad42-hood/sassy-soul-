// Shared utilities

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(date: string | Date | null, pattern = "d MMMM yyyy"): string {
  if (!date) return "—";
  try { return format(new Date(date), pattern); }
  catch { return "—"; }
}

export function formatRelative(date: string | Date | null): string {
  if (!date) return "—";
  try { return formatDistanceToNow(new Date(date), { addSuffix: true }); }
  catch { return "—"; }
}

export function formatCurrency(amount: number | null, symbol = "₹"): string {
  if (amount === null || amount === undefined) return "—";
  return `${symbol}${amount.toLocaleString("en-IN")}`;
}

export function truncate(text: string, length = 100): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + "…";
}

/** Convert bytes to human-readable size */
export function formatFileSize(bytes: number | null): string {
  if (!bytes) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) { size /= 1024; unit++; }
  return `${size.toFixed(1)} ${units[unit]}`;
}

/** Build a placeholder image URL */
export function placeholder(w = 800, h = 600, text = "Image"): string {
  return `https://placehold.co/${w}x${h}/f5e2c6/4f0d30?text=${encodeURIComponent(text)}`;
}

/** Extract Google Drive folder ID from a URL */
export function extractDriveFolderId(input: string): string | null {
  const match = input.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (match) return match[1];
  // Maybe it's already just an ID
  if (/^[a-zA-Z0-9_-]{20,}$/.test(input)) return input;
  return null;
}
