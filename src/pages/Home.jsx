import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ContactStrip from "../components/ContactStrip";
import { useLanguage } from "../context/LanguageContext";

const categoryMeta = [
	{ to: "/pergolas", img: "/assets/img/hero/hero_pergolas.jpg", num: "01", key: "pergolas" },
	{ to: "/buzones", img: "/assets/img/hero/hero_buzones.jpg", num: "02", key: "buzones" },
	{ to: "/videos", img: "/assets/img/hero/hero_videos.jpg", num: "03", key: "videos" },
];

const container = {
	hidden: {},
	show: { transition: { staggerChildren: 0.15 } },
};

const item = {
	hidden: { opacity: 0, y: 30 },
	show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Home() {
	const { t } = useLanguage();

	const categories = categoryMeta.map((cat) => ({
		...cat,
		title: t(`home.categories.${cat.key}.title`),
		desc: t(`home.categories.${cat.key}.desc`),
	}));

	return (
		<>
			<section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
				<div className="absolute inset-0">
					<img
						src="/assets/img/hero/hero_home.jpg"
						alt=""
						className="w-full h-full object-cover"
					/>
					<div className="absolute inset-0 bg-gradient-to-r from-dark/80 via-dark/60 to-dark/40" />
				</div>
				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center lg:text-left">
					<motion.div
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-4xl"
					>
						<span className="text-accent text-sm tracking-[0.2em] uppercase font-medium">
							{t("home.heroEyebrow")}
						</span>
						<h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 leading-[1.1]">
							{t("home.heroTitleMain")} <br />
							<span className="text-accent">{t("home.heroTitleAccent")}</span>
						</h1>
						<p className="text-white/70 mt-6 text-lg sm:text-xl max-w-xl">
							{t("home.heroDesc")}
						</p>
						<div className="flex flex-col sm:flex-row gap-4 mt-8">
							<Link
								to="/pergolas"
								className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-accent text-dark font-bold hover:bg-accent-light transition-all text-lg"
							>
								{t("home.ctaPrimary")}
							</Link>
							<a
								href="https://wa.me/17867902569"
								target="_blank"
								rel="noopener"
								className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all text-lg"
							>
								{t("home.ctaSecondary")}
							</a>
						</div>
					</motion.div>
				</div>
			</section>

			<section className="py-20 lg:py-28">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-center mb-16"
					>
						<span className="text-accent text-sm tracking-[0.2em] uppercase font-medium">
							{t("home.portfolioEyebrow")}
						</span>
						<h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand dark:text-white mt-3">
							{t("home.portfolioTitle")}
						</h2>
						<p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto text-lg">
							{t("home.portfolioDesc")}
						</p>
					</motion.div>
					<motion.div
						variants={container}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true }}
						className="grid md:grid-cols-3 gap-8"
					>
						{categories.map((cat) => (
							<motion.div key={cat.to} variants={item}>
								<Link
									to={cat.to}
									className="group relative block h-80 sm:h-96 rounded-2xl overflow-hidden shadow-lg"
								>
									<img
										src={cat.img}
										alt={cat.title}
										className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
									<div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
										<span className="text-accent text-sm font-bold">
											{cat.num}
										</span>
										<h3 className="text-2xl font-bold text-white mt-1">
											{cat.title}
										</h3>
										<p className="text-white/70 mt-2 text-sm">{cat.desc}</p>
										<span className="inline-block mt-4 text-accent font-medium text-sm group-hover:translate-x-2 transition-transform">
											{t("home.viewGallery")} &rarr;
										</span>
									</div>
								</Link>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			<ContactStrip />
		</>
	);
}
