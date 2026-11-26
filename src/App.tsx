import { AiPlusAnnouncement } from "@/components/landing/ai-plus-announcement";
import { FloatingNavbar } from "@/components/landing/floating-navbar";
import { Hero } from "@/components/landing/hero";
import { Analytics } from "@vercel/analytics/react";
import { lazy, Suspense, useEffect, useState } from "react";

const PreviewSection = lazy(() =>
	import("@/components/landing/preview-section").then((m) => ({ default: m.PreviewSection })),
);
const StackingSection = lazy(() =>
	import("@/components/landing/stacking-section").then((m) => ({ default: m.StackingSection })),
);
const InstallSection = lazy(() =>
	import("@/components/landing/install-section").then((m) => ({ default: m.InstallSection })),
);
const FaqSection = lazy(() =>
	import("@/components/landing/faq-section").then((m) => ({ default: m.FaqSection })),
);
const SupportSection = lazy(() =>
	import("@/components/landing/support-section").then((m) => ({ default: m.SupportSection })),
);
const DownloadSection = lazy(() =>
	import("@/components/landing/download-section").then((m) => ({ default: m.DownloadSection })),
);
const Footer = lazy(() =>
	import("@/components/landing/footer").then((m) => ({ default: m.Footer })),
);
const NotFoundPage = lazy(() =>
	import("@/components/landing/not-found-page").then((m) => ({ default: m.NotFoundPage })),
);

function isNonExistentPath(): boolean {
	const rawPath = window.location.pathname.replace(/\/+$/, "") || "/";
	return rawPath !== "/" && rawPath !== "/index.html";
}

export function App() {
	const [isNotFound, setIsNotFound] = useState(isNonExistentPath);

	useEffect(() => {
		const handleLocationChange = () => {
			setIsNotFound(isNonExistentPath());
		};

		window.addEventListener("popstate", handleLocationChange);
		return () => window.removeEventListener("popstate", handleLocationChange);
	}, []);

	const handleNavigateHome = () => {
		window.history.pushState(null, "", "/");
		setIsNotFound(false);
	};

	if (isNotFound) {
		return (
			<Suspense fallback={null}>
				<NotFoundPage onNavigateHome={handleNavigateHome} />
				<Analytics />
			</Suspense>
		);
	}

	return (
		<div className="min-h-screen bg-background text-foreground">
			<FloatingNavbar />
			<main>
				<Hero />
				<Suspense fallback={null}>
					<PreviewSection />
					<StackingSection />
					<InstallSection />
					<FaqSection />
					<SupportSection />
					<DownloadSection />
				</Suspense>
			</main>
			<Suspense fallback={null}>
				<Footer />
			</Suspense>
			<AiPlusAnnouncement />
			<Analytics />
		</div>
	);
}

export default App;
