"use client";

import Image from "next/image";
import Link from "next/link";

import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

export default function BrandLogo() {
	return (
		<Link href="/" className="flex items-center gap-2">
			<Image
				src={getStaticAssetUrl("/Container%20(1).png")}
				alt="Siana Pro"
				width={122}
				height={28}
				className="h-6 w-auto"
				priority
			/>
		</Link>
	);
}