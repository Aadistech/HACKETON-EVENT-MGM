import { motion } from 'framer-motion';

export default function SectionHeader({ number, eyebrow, title, highlight, description, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className={`mb-12 md:mb-16 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-crimson-glow ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="inline-block h-[1px] w-6 bg-crimson-neon" />
        <span className="font-bold">[{number}]</span>
        <span className="text-muted">//</span>
        <span>{eyebrow}</span>
        {isCenter && <span className="inline-block h-[1px] w-6 bg-crimson-neon" />}
      </div>

      <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}{' '}
        {highlight && <span className="text-crimson-neon neon-text-subtle">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
