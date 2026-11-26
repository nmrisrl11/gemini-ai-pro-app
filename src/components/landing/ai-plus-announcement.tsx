import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { APP_INFO } from "@/constants/app-info";

const STORAGE_KEY = "ai_plus_portal_announcement_dismissed_v1";
const APPEAR_DELAY_MS = 1500;

function readDismissed(): boolean {
	try {
		return window.sessionStorage.getItem(STORAGE_KEY) === "1";
	} catch {
		return false;
	}
}

function writeDismissed(): void {
	try {
		window.sessionStorage.setItem(STORAGE_KEY, "1");
	} catch {
		// Ignore storage errors in restricted browsing modes
	}
}

export function AiPlusAnnouncement() {
	const [isVisible, setIsVisible] = useState(false);
	const [isClosing, setIsClosing] = useState(false);
	const containerRef = useRef<HTMLElement>(null);

	useEffect(() => {
		if (readDismissed()) return;

		const timer = window.setTimeout(() => {
			setIsVisible(true);
		}, APPEAR_DELAY_MS);

		return () => window.clearTimeout(timer);
	}, []);

	const handleDismiss = useCallback(async () => {
		if (isClosing) return;
		setIsClosing(true);
		writeDismissed();

		const el = containerRef.current;
		if (el && typeof el.getAnimations === "function") {
			const animations = el.getAnimations();
			if (animations.length > 0) {
				await Promise.race([
					Promise.allSettled(animations.map((a) => a.finished)),
					new Promise((resolve) => window.setTimeout(resolve, 300)),
				]);
			} else {
				await new Promise((resolve) => window.setTimeout(resolve, 180));
			}
		} else {
			await new Promise((resolve) => window.setTimeout(resolve, 180));
		}

		setIsVisible(false);
		setIsClosing(false);
	}, [isClosing]);

	if (!isVisible) return null;

	return (
		<aside
			ref={containerRef}
			aria-label={`${APP_INFO.aiPlusName} announcement`}
			data-closing={isClosing ? "" : undefined}
			className="ai-plus-pill fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex w-fit max-w-[calc(100vw-1.5rem)] items-center gap-2 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:mx-0"
		>
			{/* Concentric pill: uniform p-1 / sm:p-1.5 inset matching FloatingNavbar */}
			<div className="flex h-10 min-w-0 items-center gap-2.5 rounded-full border border-white/12 bg-[#161312]/90 p-1 text-foreground shadow-[0_14px_38px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:h-11 sm:gap-3 sm:p-1.5">
				<span className="inline-flex h-full shrink-0 items-center rounded-full bg-primary/15 px-2.5 text-[11px] font-medium text-primary sm:px-3 sm:text-xs">
					New
				</span>

				<span className="truncate text-xs font-medium tracking-[-0.01em] text-foreground/90 sm:text-[13px]">
					{APP_INFO.aiPlusName}
				</span>

				<a
					href={APP_INFO.aiPlusUrl}
					target="_blank"
					rel="noreferrer noopener"
					title={`Visit ${APP_INFO.aiPlusName} in a new tab`}
					className="ai-plus-pill-cta inline-flex h-full shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full border border-white/60 bg-linear-to-b from-white via-[#fafafa] to-[#e8e8e8] px-3 text-[11px] font-semibold text-neutral-900 shadow-[0_2px_8px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,1)] transition-[background-color,box-shadow,transform] duration-150 ease-out hover:from-white hover:to-[#f2f2f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.97] sm:px-3.5 sm:text-xs"
				>
					<span>Visit</span>
					<ArrowUpRight
						className="ai-plus-pill-arrow size-3.5 transition-transform duration-150 ease-out"
						aria-hidden="true"
					/>
				</a>
			</div>

			{/* Detached circular glass dismiss button matching pill height */}
			<button
				type="button"
				onClick={handleDismiss}
				aria-label={`Dismiss ${APP_INFO.aiPlusName} announcement`}
				title="Dismiss"
				className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#161312]/90 text-muted-foreground shadow-[0_14px_38px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-white/20 hover:bg-[#1f1b1a]/95 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.95] sm:size-11"
			>
				<X className="size-4" aria-hidden="true" />
			</button>
		</aside>
	);
}
