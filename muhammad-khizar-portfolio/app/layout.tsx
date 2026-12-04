import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Khizar | Pharm.D. Student, Researcher & Leader",
  description: "Academic portfolio of Muhammad Khizar — pharmaceutical sciences, research, leadership and healthcare service.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
