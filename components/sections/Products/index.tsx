import Image, { type StaticImageData } from "next/image";

import ArrowIcon from "@/components/common/ArrowIcon";
import PortfolioSection from "@/components/common/PortfolioSection";
import finansuScreenshot from "@/public/products/finansu.jpg";
import bingoScreenshot from "@/public/products/nutfes_bingo.jpg";

type Preview = "desktop" | "mobile";

type Product = {
	id: string;
	title: string;
	image: string | StaticImageData;
	imageAlt?: string;
	preview?: Preview;
	description: string;
	technology: string;
	deployUrl: string;
	githubUrl: string;
};

const products: Product[] = [
	{
		id: "nutfes-bingo",
		title: "nutfes-bingo",
		image: bingoScreenshot,
		preview: "mobile",
		description: "技大祭のビンゴ大会で使うアプリ。",
		technology: "React / Vite / Cloudflare Workers / Durable Objects / R2",
		deployUrl: "https://bingo.nutfes.net/",
		githubUrl: "https://github.com/NUTFes/nutfes-Bingo",
	},
	{
		id: "finansu",
		title: "FinanSu",
		image: finansuScreenshot,
		preview: "desktop",
		imageAlt: "FinanSuのログイン画面",
		description: "技大祭の財務情報を管理するWebアプリ。",
		technology: "Next.js / Go (Echo) / MySQL",
		deployUrl: "https://finansu.nutfes.net/",
		githubUrl: "https://github.com/NUTFes/FinanSu",
	},
	{
		id: "giving-campaign-autofill",
		title: "Giving Campaign Autofill App",
		image: "/products/giving_campaign_autofill_app.webp",
		description: "Giving Campaignの投票フォームに自動で入力するアプリ。",
		technology: "Flutter",
		deployUrl: "",
		githubUrl: "https://github.com/TkymHrt/giving_campaign_autofill_app",
	},
	{
		id: "wake-on-lan",
		title: "Wake on LAN App",
		image: "/products/wake_on_lan_app.webp",
		description: "ブラウザからWake on LANでネットワーク内の端末を起動するアプリ。",
		technology: "Next.js / Go",
		deployUrl: "",
		githubUrl: "https://github.com/TkymHrt/wake-on-lan-app",
	},
	{
		id: "communication-ai",
		title: "Communication AI",
		image: "/products/communication_ai.webp",
		description: "生成AIと音声で会話できるWebアプリ。",
		technology: "Next.js / Tailwind CSS",
		deployUrl: "",
		githubUrl: "https://github.com/takumi0616/communication-ai",
	},
	{
		id: "prompt-lab",
		title: "Prompt Lab",
		image: "/products/prompt_lab.webp",
		description: "生成AIのパラメータを変えて、出力とプロンプトの評価指標を確認できるWebアプリ。",
		technology: "Next.js",
		deployUrl: "https://ai-prompt-lab.vercel.app/",
		githubUrl: "https://github.com/takumi0616/prompt-lab",
	},
	{
		id: "lets-pics",
		title: "Let's Pics",
		image: "/products/let's_pics.webp",
		description: "英語のお題に合う写真を撮って高得点を目指す学習ゲーム。",
		technology: "",
		deployUrl: "https://jphacks.nosse.net/",
		githubUrl: "https://github.com/jphacks/kz_2404",
	},
];

function ProductPreview({ product }: { product: Product }) {
	const alt = product.imageAlt ?? `${product.title}の画面`;

	if (!product.preview) {
		return (
			<div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-xl bg-lavender">
				<Image
					src={product.image}
					alt={alt}
					fill
					sizes="(min-width: 1280px) 568px, (min-width: 768px) 46vw, 100vw"
					className="object-contain p-5 sm:p-8"
				/>
			</div>
		);
	}

	return (
		<div className="mb-6 flex h-88 w-full items-center justify-center rounded-xl bg-lavender p-5 sm:h-96 sm:p-8">
			<div
				className={
					product.preview === "mobile"
						? "w-full max-w-35 overflow-hidden rounded-xl border border-line sm:max-w-36"
						: "w-full overflow-hidden rounded-xl border border-line"
				}
			>
				<Image
					src={product.image}
					alt={alt}
					sizes={product.preview === "mobile" ? "144px" : "(min-width: 1280px) 504px, (min-width: 768px) 42vw, 90vw"}
					className="h-auto w-full"
				/>
			</div>
		</div>
	);
}

export default function Products() {
	return (
		<PortfolioSection id="Products">
			<h2 id="Products-heading" className="section-heading mb-10 sm:mb-12">
				Projects
			</h2>
			<div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
				{products.map((product) => (
					<article key={product.id} className="flex min-w-0 flex-col items-start">
						<ProductPreview product={product} />
						<h3 className="text-2xl leading-snug font-semibold text-ink">{product.title}</h3>
						<p className="mt-3 max-w-[65ch] text-base leading-7 text-muted">{product.description}</p>
						{product.technology && <p className="mt-3 text-sm leading-6 text-muted">{product.technology}</p>}
						<div className="mt-auto flex flex-wrap gap-3 pt-6">
							{product.deployUrl && (
								<a
									href={product.deployUrl}
									aria-label={`アプリを見る：${product.title}（新しいタブ）`}
									className="inline-flex min-h-11 items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-ink"
									target="_blank"
									rel="noopener noreferrer"
								>
									アプリを見る
									<ArrowIcon className="h-4 w-4" />
								</a>
							)}
							<a
								href={product.githubUrl}
								aria-label={`GitHub：${product.title}（新しいタブ）`}
								className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-plum hover:bg-lavender"
								target="_blank"
								rel="noopener noreferrer"
							>
								GitHub
								<ArrowIcon className="h-4 w-4" />
							</a>
						</div>
					</article>
				))}
			</div>
		</PortfolioSection>
	);
}
