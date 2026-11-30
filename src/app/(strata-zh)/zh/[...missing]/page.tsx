import { notFound } from "next/navigation";

// Unmatched URLs would otherwise skip this group's root layout and render Next's bare 404.
export default function Missing() {
  notFound();
}
