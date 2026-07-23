import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

export default function ContactStrip() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-brand">
      <div className="absolute inset-0 bg-[url('/assets/img/hero/hero_contact.jpg')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/90 to-brand/70" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent text-sm tracking-[0.2em] uppercase font-medium"
        >
          {t('contact.eyebrow')}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight"
        >
          {t('contact.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/70 mt-4 text-lg max-w-xl mx-auto"
        >
          {t('contact.desc')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
        >
          {[
            { href: 'https://wa.me/17867902569', label: '+1 786 790 2569' },
            { href: 'https://wa.me/17866339898', label: '+1 786 633 9898' },
          ].map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-green-500/20 hover:bg-green-500/30 text-green-400 hover:text-green-300 font-semibold transition-all text-lg border border-green-500/20 hover:border-green-500/40"
            >
              <svg className="w-6 h-6" viewBox="0 0 32 32" fill="currentColor">
                <path d="M16.001 2.667C8.641 2.667 2.667 8.64 2.667 16c0 2.462.666 4.77 1.827 6.755L2.667 29.333l6.755-1.788A13.28 13.28 0 0 0 16.001 29.333c7.36 0 13.333-5.973 13.333-13.333S23.361 2.667 16.001 2.667zm0 24.243a10.86 10.86 0 0 1-5.55-1.522l-.398-.236-4.008 1.061 1.07-3.908-.26-.402a10.86 10.86 0 0 1-1.657-5.803c0-6.003 4.88-10.883 10.883-10.883S26.884 10.097 26.884 16.1 22.004 26.91 16.001 26.91zm5.96-8.15c-.327-.164-1.93-.953-2.23-1.062-.299-.109-.517-.163-.735.164-.217.327-.844 1.062-1.035 1.28-.19.218-.38.245-.707.082-.327-.164-1.38-.509-2.628-1.62-.972-.867-1.628-1.937-1.819-2.264-.19-.327-.02-.504.144-.667.148-.147.327-.382.49-.573.164-.19.218-.327.327-.545.109-.218.055-.409-.027-.573-.082-.164-.735-1.771-1.007-2.426-.265-.638-.535-.551-.735-.561l-.626-.011a1.2 1.2 0 0 0-.872.409c-.3.327-1.145 1.119-1.145 2.727s1.172 3.163 1.335 3.381c.164.218 2.307 3.522 5.589 4.94.781.337 1.39.539 1.865.69.784.249 1.497.214 2.061.13.629-.094 1.93-.789 2.202-1.55.272-.762.272-1.415.19-1.55-.081-.136-.299-.218-.626-.382z" />
              </svg>
              {label}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
