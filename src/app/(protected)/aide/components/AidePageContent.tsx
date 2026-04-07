"use client";

import EspaceClientSidebar from "@/app/(protected)/espace-client/layout/components/EspaceClientSidebar";

import AideHeader from "./AideHeader";
import AideHero from "./AideHero";
import ContactSection from "./ContactSection";
import FaqSection from "./FaqSection";
import HelpCategoriesSection from "./HelpCategoriesSection";
import { useAide } from "../hooks/useAide";
import StatsSection from "./StatsSection";
import SupportFab from "./SupportFab";

export default function AidePageContent() {
	const { openFaq, toggleFaq, helpCategories, faqItems, stats } = useAide();

	return (
		<div className="min-h-screen bg-[#f4f6fb] text-[#233760]">
			<AideHeader />

			<main className="mx-auto flex w-full max-w-350 gap-4 px-3 py-4 lg:gap-6 lg:px-6 lg:py-5">
				<div className="hidden lg:block lg:w-72.5 lg:shrink-0">
					<EspaceClientSidebar />
				</div>

				<section className="min-w-0 flex-1">
					<AideHero />
					<HelpCategoriesSection helpCategories={helpCategories} />
					<FaqSection faqItems={faqItems} openFaq={openFaq} onToggleFaq={toggleFaq} />
					<ContactSection />
					<StatsSection stats={stats} />
				</section>
			</main>

			<SupportFab />
		</div>
	);
}
