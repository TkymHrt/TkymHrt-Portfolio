import PortfolioSection from "@/components/common/PortfolioSection";

export default function About() {
	return (
		<PortfolioSection id="About">
			<h2 id="About-heading" className="section-heading">
				About
			</h2>
			<div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
				<div>
					<h3 className="text-2xl font-semibold text-ink sm:text-3xl">フロントエンド開発</h3>
					<p className="mt-4 text-base leading-8 text-muted sm:text-lg sm:leading-9">
						技大祭実行委員会の情報局（NUTMEG）に所属しています。技大祭やハッカソンで、Webアプリやモバイルアプリの画面を設計・実装してきました。
					</p>
				</div>
				<div>
					<h3 className="text-2xl font-semibold text-ink sm:text-3xl">ステレオ画像の深度推定</h3>
					<p className="mt-4 text-base leading-8 text-muted sm:text-lg sm:leading-9">
						低解像度のステレオ画像に超解像処理を施し、処理の前後で左右の画像のずれや奥行きの推定値がどう変わるかを調べています。
					</p>
				</div>
			</div>
		</PortfolioSection>
	);
}
