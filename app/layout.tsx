import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { metadata as localMetadata } from "@/app/data/products.json";
import "normalize.css";
import "./globalVars.css";
import "./globalStyles.css";

const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
});

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
	title: "Malvern PLP",
	description: localMetadata.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className={`${inter.variable}`}>
			<body>{children}</body>
		</html>
	);
}
