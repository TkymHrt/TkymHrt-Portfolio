import ArrowIcon from "@/components/common/ArrowIcon";

export default function HeroHeader() {
	return (
		<section id="Home" aria-labelledby="Home-heading" className="shell py-10 sm:py-16 lg:py-20">
			<h1
				id="Home-heading"
				className="hero-name font-display text-[clamp(3.5rem,8vw,6rem)] leading-[1.02] font-medium tracking-[-0.04em]"
			>
				Takayama
				<br />
				Haruto
			</h1>
			<p className="mt-5 text-xl leading-relaxed font-medium sm:text-2xl">高山 悠斗</p>
			<p className="mt-2 flex flex-wrap gap-x-2 text-base leading-relaxed text-muted">
				<span>長岡技術科学大学 工学部</span>
				<span>機械工学分野 4年</span>
			</p>
			<div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-7">
				<a
					href="#Products"
					className="inline-flex items-center gap-3 rounded-full bg-plum px-6 py-3 text-base font-medium text-white transition-colors hover:bg-ink"
				>
					制作物を見る
					<ArrowIcon direction="right" />
				</a>
				<a href="#Works" className="action-link text-sm sm:text-base">
					研究・受賞歴
					<ArrowIcon direction="right" />
				</a>
			</div>
		</section>
	);
}
