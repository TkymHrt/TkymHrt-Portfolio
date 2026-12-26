import ArrowIcon from "@/components/common/ArrowIcon";
import PortfolioSection from "@/components/common/PortfolioSection";

const milestones = [
	{
		id: "practical-training-2026",
		date: "2026年10月5日",
		dateTime: "2026-10-05",
		endDate: "2027年2月5日",
		endDateTime: "2027-02-05",
		title: "長岡技術科学大学の実務訓練（長期インターンシップ）",
		detail: "メーカーでDXの推進に携わっています。",
	},
	{
		id: "jspe-award-2026",
		date: "2026年9月15日",
		dateTime: "2026-09-15",
		title: "2026年度精密工学会秋季大会学術講演会",
		detail: "企業賞【株式会社東京精密】受賞",
		research: {
			title: "低解像度ステレオ画像に対する超解像が左右整合性および視差・深度推定に与える影響",
			articleUrl: "https://mcweb.nagaokaut.ac.jp/j/archives/9754",
		},
	},
	{
		id: "jphacks-2024",
		date: "2024年10月",
		dateTime: "2024-10",
		title: "JPHACKS2024 Hack Day 金沢会場",
		detail: "Best Hackday Award 受賞",
	},
	{
		id: "geek-expo-2024",
		date: "2024年9月",
		dateTime: "2024-09",
		title: "技育博 Vol.4 参加",
	},
	{
		id: "geek-camp-2024-12",
		date: "2024年8月",
		dateTime: "2024-08",
		title: "技育CAMP マンスリーハッカソン vol.12 参加",
	},
	{
		id: "geek-camp-2024-14",
		date: "2024年2月",
		dateTime: "2024-02",
		title: "技育CAMP マンスリーハッカソン vol.14 参加",
	},
	{
		id: "geek-exhibition-2023",
		date: "2023年7月",
		dateTime: "2023-07",
		title: "技育展2023 中部ブロック予選 参加",
	},
	{
		id: "university-entrance",
		date: "2023年4月",
		dateTime: "2023-04",
		title: "長岡技術科学大学 入学",
	},
	{
		id: "high-school-graduation",
		date: "2023年3月",
		dateTime: "2023-03",
		title: "新潟明訓高等学校 卒業",
	},
].toSorted((a, b) => b.dateTime.localeCompare(a.dateTime));

export default function Works() {
	return (
		<PortfolioSection id="Works">
			<h2 id="Works-heading" className="section-heading mb-10 sm:mb-12">
				Research &amp; Works
			</h2>
			<ol className="border-t border-line">
				{milestones.map((item) => (
					<li key={item.id} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[160px_1fr] sm:gap-8">
						<div className="text-sm leading-7 text-muted">
							<time dateTime={item.dateTime}>{item.date}</time>
							{item.endDate && (
								<>
									〜
									<time className="inline-block" dateTime={item.endDateTime}>
										{item.endDate}
									</time>
								</>
							)}
						</div>
						<div>
							<h3 className="text-base leading-7 font-medium text-balance text-ink sm:text-lg">{item.title}</h3>
							{item.detail && <p className="mt-1 text-sm leading-7 text-muted">{item.detail}</p>}
							{item.research && (
								<>
									<p className="mt-4 max-w-[55ch] text-base leading-8 text-ink">{item.research.title}</p>
									<a href={item.research.articleUrl} className="action-link mt-2 text-sm text-plum">
										大学の受賞記事を読む
										<ArrowIcon className="h-4 w-4" />
									</a>
								</>
							)}
						</div>
					</li>
				))}
			</ol>
		</PortfolioSection>
	);
}
