import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import { pergolas } from "../data/galleryData";
import ContactStrip from "../components/ContactStrip";
import Lightbox from "../components/Lightbox";
import { useLanguage } from "../context/LanguageContext";

export default function Pergolas() {
	const [lightboxIndex, setLightboxIndex] = useState(null);
	const { t } = useLanguage();

	const fullImages = pergolas.map((f) => `/assets/img/pergolas/${f}`);
	const thumbImages = pergolas.map((f) => `/assets/img/thumbs/pergolas/${f}`);

	return (
		<>
			<section className="relative pt-10 lg:pt-15">
				<div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
					<img
						src="/assets/img/hero/hero_pergolas.jpg"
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
							{t("pergolas.eyebrow")}
						</motion.span>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
							className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2"
						>
							{t("pergolas.title")}
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
							className="text-white/70 mt-2 max-w-xl text-sm sm:text-base"
						>
							{t("pergolas.desc")}
						</motion.p>
					</div>
				</div>
			</section>

			<section className="py-8 lg:py-10">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
						<Link
							to="/"
							className="text-brand hover:text-accent dark:text-white/80 dark:hover:text-accent transition-colors"
						>
							{t("gallery.breadcrumbHome")}
						</Link>
						<span className="mx-2">/</span>
						{t("pergolas.breadcrumbLabel")}
						<span className="mx-2">&middot;</span>
						<span className="inline-flex items-center px-3 py-0.5 rounded-full bg-brand/10 text-brand dark:bg-white/10 dark:text-white text-xs font-semibold">
							{t("gallery.projectsCount", { count: pergolas.length })}
						</span>
					</p>

					<motion.div
						initial="hidden"
						animate="show"
						variants={{
							hidden: {},
							show: { transition: { staggerChildren: 0.05 } },
						}}
						className="gallery-grid"
					>
						{thumbImages.map((thumb, i) => (
							<motion.figure
								key={i}
								variants={{
									hidden: { opacity: 0, y: 20 },
									show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
								}}
								className="relative overflow-hidden rounded-xl cursor-pointer group shadow-md hover:shadow-xl transition-shadow"
								onClick={() => setLightboxIndex(i)}
							>
								<img
									src={thumb}
									loading="lazy"
									alt={t("pergolas.thumbAlt", { index: i + 1 })}
									className="w-full h-56 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
								/>
								<div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/30 transition-colors duration-300 flex items-center justify-center">
									<ZoomIn
										className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-2 group-hover:translate-y-0"
										strokeWidth={1.75}
									/>
								</div>
							</motion.figure>
						))}
					</motion.div>
				</div>
			</section>

			<ContactStrip />

			<Lightbox
				images={fullImages}
				index={lightboxIndex}
				onClose={() => setLightboxIndex(null)}
				onPrev={() =>
					setLightboxIndex(
						(i) => (i - 1 + fullImages.length) % fullImages.length,
					)
				}
				onNext={() => setLightboxIndex((i) => (i + 1) % fullImages.length)}
			/>
		</>
	);
}
