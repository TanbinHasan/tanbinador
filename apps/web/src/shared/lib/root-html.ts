import { cn } from "cn";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  preload: false,
});

export const ROOT_HTML_CLASS_NAME = cn(
  "dark antialiased",
  geistSans.variable,
  geistMono.variable,
);
