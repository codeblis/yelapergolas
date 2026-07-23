import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { videos } from "../data/galleryData";
import ContactStrip from "../components/ContactStrip";
import { useLanguage } from "../context/LanguageContext";

export default function Videos() {
	const { language, t } = useLanguage();

	return (
		<>
			<section className="relative pt-10 lg:pt-15">
				<div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
					<img
						src="/assets/img/hero/hero_videos.jpg"
						alt=""
						className="w-full h-full object-cover"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/40 to-dark/20" />
					<div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 lg:pb-12">
						<motion.span
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							className="text-accent text-sm tracking-[0.2em] uppercase font-medium"
						>
							{t("videos.eyebrow")}
						</motion.span>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
							className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2"
						>
							{t("videos.title")}
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
							className="text-white/70 mt-2 max-w-xl text-sm sm:text-base"
						>
							{t("videos.desc")}
						</motion.p>
					</div>
				</div>
			</section>

			<section className="py-10 lg:py-14">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
						<Link
							to="/"
							className="text-brand hover:text-accent dark:text-white/80 dark:hover:text-accent transition-colors"
						>
							{t("gallery.breadcrumbHome")}
						</Link>
						<span className="mx-2">/</span>
						{t("videos.breadcrumbLabel")}
					</p>

					<motion.div
						initial="hidden"
						animate="show"
						variants={{
							hidden: {},
							show: { transition: { staggerChildren: 0.15 } },
						}}
						className="grid md:grid-cols-2 gap-8"
					>
						{videos.map((v, i) => (
							<motion.div
								key={i}
								variants={{
									hidden: { opacity: 0, y: 30 },
									show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
								}}
								className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
							>
								<div className="relative bg-black">
									<video
										controls
										preload="metadata"
										poster={`/assets/video/${v.poster}`}
										className="w-full aspect-video object-cover"
									>
										<source src={`/assets/video/${v.src}`} type="video/mp4" />
										{t("videos.unsupported")}
									</video>
								</div>
								<div className="p-5">
									<h3 className="text-lg font-bold text-brand dark:text-white">{v.title[language]}</h3>
									<p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">{v.desc[language]}</p>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			<ContactStrip />
		</>
	);
}
