export default function ProjectCard({ project, featured = false }) {
  return (
    <div
      className="section-card card-hover overflow-hidden flex flex-col"
      style={{ borderTop: `4px solid ${project.color}` }}
    >
      {/* Color band / mock preview */}
      <div
        className="h-40 flex items-center justify-center"
        style={{ background: project.colorLight }}
      >
        <div className="text-center px-6">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-2"
            style={{ background: project.color, color: "#fff" }}
          >
            {project.title[0]}
          </div>
          <p className="text-xs font-mono text-muted">{project.subtitle}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {featured && (
          <span className="inline-block mb-2 text-xs font-semibold text-purple bg-purple/10 px-3 py-1 rounded-full w-fit">
            Featured
          </span>
        )}
        <h3 className="font-display font-bold text-xl text-ink mb-2">{project.title}</h3>
        <p className="text-sm text-ink-light leading-relaxed flex-1">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 rounded-md border"
              style={{ borderColor: project.color + "55", color: project.color, background: project.colorLight }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 mt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-outline text-sm py-2 px-4"
          >
            GitHub ↗
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn-gold text-sm py-2 px-4"
            >
              Live ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
