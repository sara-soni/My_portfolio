import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card group overflow-hidden"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="space-y-3 p-6">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {project.title}
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-slate-500 transition hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400"
          >
            Source Code
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-slate-900 transition hover:text-primary-600 dark:text-white dark:hover:text-primary-400"
          >
            Live Preview {"->"}
          </a>
        </div>
      </div>
    </motion.article>
  )
}

