import { Analytics } from "@vercel/analytics/react";

import MotionPreferences from "@/components/common/MotionPreferences";
import ScrollProgressIndicator from "@/components/common/ScrollProgressIndicator";
import { Footer, Header, HeroHeader } from "@/components/layout";
import { About, Contact, Products, Works } from "@/components/sections";

export default function MainPage() {
	return (
		<>
			<MotionPreferences>
				<Header />
				<HeroHeader />
				<main id="main-content" tabIndex={-1} className="border-t border-line">
					<About />
					<Products />
					<Works />
					<Contact />
				</main>
				<Footer />
				<ScrollProgressIndicator />
			</MotionPreferences>
			{import.meta.env.VERCEL && <Analytics />}
		</>
	);
}
