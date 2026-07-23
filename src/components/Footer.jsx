import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
	const { t } = useLanguage();

	return (
		<footer className="bg-dark text-white/70 py-10">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex text-center flex-col sm:flex-row items-center justify-center gap-6">
					<span className="text-sm">
						&copy; {new Date().getFullYear()} YelaPergolas. {t("footer.rights")}
					</span>
				</div>
			</div>
		</footer>
	);
}
