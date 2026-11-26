import { Grainient } from "@/components/ui/grainient";
import { APP_INFO } from "@/constants/app-info";
import { ArrowRight } from "lucide-react";

const BRAND_GRAINIENT_COLORS = ["#120f17", "#2a0f0a", "#9a3412", "#f97316", "#fed7aa"];

export function Hero() {
	return (
		<section
			onContextMenu={(e) => e.preventDefault()}
			className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-20 sm:px-6"
		>
			{/* Entire Hero Background is Grainient */}
			<div className="pointer-events-auto absolute inset-0 z-0">
				<Grainient
					colors={BRAND_GRAINIENT_COLORS}
					angle={0}
					bands={1}
					speed={1}
					flow={0.85}
					scale={1}
					softness={1}
					silk={0.35}
					grainAmount={0.08}
					grainSize={1.2}
					grainAnimated={true}
					interactive={true}
					stir={1}
					clickSwirl={false}
					intro={true}
				/>
			</div>

			{/* Smooth bottom blend into the next section */}
			<div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 bg-linear-to-t from-background to-transparent" />

			{/* Centered Content: [Logo] -> [Title] -> [Description] -> [CTA] */}
			<div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
				{/* [Logo]: Clean tilted app icon without card container */}
				<picture className="size-32 select-none sm:size-40">
					<source srcSet="/icons/512.webp" type="image/webp" />
					<img
						src="/icons/512.png"
						alt={APP_INFO.name}
						title={APP_INFO.name}
						draggable={false}
						fetchPriority="high"
						width={160}
						height={160}
						className="size-full rotate-[-8deg] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] select-none"
					/>
				</picture>

				{/* [Title]: App Name with clean, high-impact display typography */}
				<h1 className="mt-8 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-6xl md:text-7xl md:leading-[1.1]">
					{APP_INFO.name}
				</h1>

				{/* [Description]: Refined & purposeful copywriting */}
				<p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
					An independent, open-source browser extension to manage eligible Google One promotional
					tiers and verify checkout pricing with real-time protection.
				</p>

				{/* [CTA]: White tactile download button + subtle ghost repository link */}
				<div className="mt-9 flex flex-col items-center">
					<a
						href={APP_INFO.releaseZipUrl}
						download="google-ai-pro-portal-v1.0.0.zip"
						target="_blank"
						rel="noreferrer noopener"
						title="Download Google AI Pro Portal Extension (.zip)"
						className="group relative cursor-pointer overflow-hidden rounded-full border border-white/60 bg-linear-to-b from-white via-[#fafafa] to-[#e8e8e8] px-10 py-4 text-[16px] font-semibold text-neutral-900 shadow-[0_12px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 ease-out hover:from-white hover:to-[#f2f2f2] hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)] active:scale-[0.98] sm:px-11 sm:py-4.5 sm:text-[17px]"
					>
						Download Extension
					</a>

					<a
						href={APP_INFO.githubUrl}
						target="_blank"
						rel="noreferrer noopener"
						title="View Google AI Pro Portal on GitHub"
						className="group mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/80 transition-colors duration-200 hover:text-white sm:text-[13px]"
					>
						<span>Open source on GitHub</span>
						<ArrowRight
							className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
							aria-hidden="true"
						/>
					</a>
				</div>
			</div>
		</section>
	);
}
