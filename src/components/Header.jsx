import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
	const [open, setOpen] = useState(false);
	const { language, setLanguage, t } = useLanguage();
	const { theme, toggleTheme } = useTheme();

	const navItems = [
		{ to: "/", label: t("nav.home") },
		{ to: "/pergolas", label: t("nav.pergolas") },
		{ to: "/buzones", label: t("nav.buzones") },
		{ to: "/videos", label: t("nav.videos") },
	];

	return (
		<header className="fixed top-0 left-0 right-0 z-50 bg-brand/95 backdrop-blur-md shadow-lg">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-25 lg:h-20">
					<Link to="/" className="flex items-center gap-3 group">
						<img
							src="/assets/img/logo/emblem.png"
							alt="YelaPergolas"
							className="h-15 w-15 rounded-full ring-3 ring-accent/80 group-hover:ring-accent transition-all bg-white"
						/>
						<div className="leading-tight">
							<span className="block text-white font-bold text-lg tracking-tight">
								YelaPergolas
							</span>
							<span className="block text-accent text-xs tracking-widest uppercase">
								{t("nav.tagline")}
							</span>
						</div>
					</Link>

					<button
						type="button"
						className="lg:hidden text-white p-2 hover:text-accent transition-colors"
						onClick={() => setOpen(!open)}
						aria-label="Abrir menú"
					>
						<svg
							className="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							{open ? (
								<path
									strokeLinecap="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							) : (
								<path
									strokeLinecap="round"
									strokeWidth={2}
									d="M4 6h16M4 12h16M4 18h16"
								/>
							)}
						</svg>
					</button>

					<nav className="hidden lg:flex items-center gap-1">
						{navItems.map(({ to, label }) => (
							<NavLink
								key={to}
								to={to}
								end={to === "/"}
								className={({ isActive }) =>
									`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
										isActive
											? "bg-accent text-dark"
											: "text-white/80 hover:text-white hover:bg-white/10"
									}`
								}
							>
								{label}
							</NavLink>
						))}
						<a
							href="https://wa.me/17867902569"
							target="_blank"
							rel="noopener"
							className="ml-3 flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 text-green-400 hover:bg-green-500/30 hover:text-green-300 transition-all text-sm font-medium"
						>
							<svg className="w-4 h-4" viewBox="0 0 32 32" fill="currentColor">
								<path d="M16.001 2.667C8.641 2.667 2.667 8.64 2.667 16c0 2.462.666 4.77 1.827 6.755L2.667 29.333l6.755-1.788A13.28 13.28 0 0 0 16.001 29.333c7.36 0 13.333-5.973 13.333-13.333S23.361 2.667 16.001 2.667zm0 24.243a10.86 10.86 0 0 1-5.55-1.522l-.398-.236-4.008 1.061 1.07-3.908-.26-.402a10.86 10.86 0 0 1-1.657-5.803c0-6.003 4.88-10.883 10.883-10.883S26.884 10.097 26.884 16.1 22.004 26.91 16.001 26.91zm5.96-8.15c-.327-.164-1.93-.953-2.23-1.062-.299-.109-.517-.163-.735.164-.217.327-.844 1.062-1.035 1.28-.19.218-.38.245-.707.082-.327-.164-1.38-.509-2.628-1.62-.972-.867-1.628-1.937-1.819-2.264-.19-.327-.02-.504.144-.667.148-.147.327-.382.49-.573.164-.19.218-.327.327-.545.109-.218.055-.409-.027-.573-.082-.164-.735-1.771-1.007-2.426-.265-.638-.535-.551-.735-.561l-.626-.011a1.2 1.2 0 0 0-.872.409c-.3.327-1.145 1.119-1.145 2.727s1.172 3.163 1.335 3.381c.164.218 2.307 3.522 5.589 4.94.781.337 1.39.539 1.865.69.784.249 1.497.214 2.061.13.629-.094 1.93-.789 2.202-1.55.272-.762.272-1.415.19-1.55-.081-.136-.299-.218-.626-.382z" />
							</svg>
							{t("nav.whatsapp")}
						</a>

						<div className="ml-3 flex items-center gap-2 pl-3 border-l border-white/15">
							<div className="flex items-center rounded-full bg-white/10 p-0.5 text-xs font-semibold">
								<button
									type="button"
									onClick={() => setLanguage("es")}
									className={`px-2.5 py-1 rounded-full transition-colors ${
										language === "es"
											? "bg-accent text-dark"
											: "text-white/70 hover:text-white"
									}`}
								>
									ES
								</button>
								<button
									type="button"
									onClick={() => setLanguage("en")}
									className={`px-2.5 py-1 rounded-full transition-colors ${
										language === "en"
											? "bg-accent text-dark"
											: "text-white/70 hover:text-white"
									}`}
								>
									EN
								</button>
							</div>
							<button
								type="button"
								onClick={toggleTheme}
								aria-label={theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"}
								className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-colors"
							>
								{theme === "dark" ? (
									<Sun className="w-4 h-4" />
								) : (
									<Moon className="w-4 h-4" />
								)}
							</button>
						</div>
					</nav>
				</div>
			</div>

			<AnimatePresence>
				{open && (
					<motion.nav
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.3 }}
						className="lg:hidden overflow-hidden bg-brand/98 border-t border-white/10"
					>
						<div className="px-4 py-4 space-y-2">
							{navItems.map(({ to, label }) => (
								<NavLink
									key={to}
									to={to}
									end={to === "/"}
									onClick={() => setOpen(false)}
									className={({ isActive }) =>
										`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
											isActive
												? "bg-accent text-dark"
												: "text-white/80 hover:bg-white/10 hover:text-white"
										}`
									}
								>
									{label}
								</NavLink>
							))}
							<a
								href="https://wa.me/17867902569"
								target="_blank"
								rel="noopener"
								className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-500/20 text-green-400 hover:bg-green-500/30 text-sm font-medium"
							>
								<svg
									className="w-5 h-5"
									viewBox="0 0 32 32"
									fill="currentColor"
								>
									<path d="M16.001 2.667C8.641 2.667 2.667 8.64 2.667 16c0 2.462.666 4.77 1.827 6.755L2.667 29.333l6.755-1.788A13.28 13.28 0 0 0 16.001 29.333c7.36 0 13.333-5.973 13.333-13.333S23.361 2.667 16.001 2.667zm0 24.243a10.86 10.86 0 0 1-5.55-1.522l-.398-.236-4.008 1.061 1.07-3.908-.26-.402a10.86 10.86 0 0 1-1.657-5.803c0-6.003 4.88-10.883 10.883-10.883S26.884 10.097 26.884 16.1 22.004 26.91 16.001 26.91zm5.96-8.15c-.327-.164-1.93-.953-2.23-1.062-.299-.109-.517-.163-.735.164-.217.327-.844 1.062-1.035 1.28-.19.218-.38.245-.707.082-.327-.164-1.38-.509-2.628-1.62-.972-.867-1.628-1.937-1.819-2.264-.19-.327-.02-.504.144-.667.148-.147.327-.382.49-.573.164-.19.218-.327.327-.545.109-.218.055-.409-.027-.573-.082-.164-.735-1.771-1.007-2.426-.265-.638-.535-.551-.735-.561l-.626-.011a1.2 1.2 0 0 0-.872.409c-.3.327-1.145 1.119-1.145 2.727s1.172 3.163 1.335 3.381c.164.218 2.307 3.522 5.589 4.94.781.337 1.39.539 1.865.69.784.249 1.497.214 2.061.13.629-.094 1.93-.789 2.202-1.55.272-.762.272-1.415.19-1.55-.081-.136-.299-.218-.626-.382z" />
								</svg>
								{t("nav.whatsapp")}
							</a>

							<div className="flex items-center justify-between gap-3 pt-2">
								<div className="flex items-center rounded-full bg-white/10 p-0.5 text-xs font-semibold">
									<button
										type="button"
										onClick={() => setLanguage("es")}
										className={`px-3 py-1.5 rounded-full transition-colors ${
											language === "es"
												? "bg-accent text-dark"
												: "text-white/70 hover:text-white"
										}`}
									>
										ES
									</button>
									<button
										type="button"
										onClick={() => setLanguage("en")}
										className={`px-3 py-1.5 rounded-full transition-colors ${
											language === "en"
												? "bg-accent text-dark"
												: "text-white/70 hover:text-white"
										}`}
									>
										EN
									</button>
								</div>
								<button
									type="button"
									onClick={toggleTheme}
									aria-label={theme === "dark" ? "Activar tema claro" : "Activar tema oscuro"}
									className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-colors"
								>
									{theme === "dark" ? (
										<Sun className="w-4 h-4" />
									) : (
										<Moon className="w-4 h-4" />
									)}
								</button>
							</div>
						</div>
					</motion.nav>
				)}
			</AnimatePresence>
		</header>
	);
}
