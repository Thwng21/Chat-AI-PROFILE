import { LuArrowUpRight, LuCheck, LuX } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import Dialog from "./Dialog";
import ImageCarousel from "./ImageCarousel";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const ProjectDialog = ({ project, onClose }) => {
  const { common, projects: t } = useText(ui);
  return (
  <Dialog label={project.title} onClose={onClose}>
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface py-2 pl-5 pr-3 sm:pl-8">
      <h3 className="truncate text-lg">{project.title}</h3>
      <button type="button" onClick={onClose} className="btn-icon" aria-label={common.close}>
        <LuX />
      </button>
    </div>
    <ImageCarousel images={project.images} alt={project.title} />
    <div className="space-y-8 p-5 sm:p-8">
      <div>
        <p className="flex flex-wrap gap-x-5 text-sm tabular-nums text-muted">
          <span>{project.period}</span>
          {project.team && <span>{project.team}</span>}
        </p>
        <p className="mt-2 max-w-prose leading-relaxed">{project.description}</p>
      </div>
      {(project.link || project.github) && (
        <div className="flex flex-wrap gap-3">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {common.visit} <LuArrowUpRight aria-hidden="true" />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <SiGithub aria-hidden="true" /> {common.source}
            </a>
          )}
        </div>
      )}
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <div>
          <h4 className="font-semibold">{t.features}</h4>
          <ul className="mt-3 space-y-2.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-relaxed">
                <LuCheck className="mt-1 shrink-0 text-muted" aria-hidden="true" /> {feature}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">{t.tech}</h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
            {project.tech.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
      {project.process && (
        <div>
          <h4 className="font-semibold">{t.process}</h4>
          <ol className="mt-4 grid gap-6 border-t border-line pt-5 md:grid-cols-3">
            {project.process.map(({ phase, date, tasks }) => (
              <li key={phase}>
                <p className="text-sm font-medium">{phase}</p>
                {date && <p className="text-sm tabular-nums text-muted">{date}</p>}
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
                  {tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  </Dialog>
  );
};

export default ProjectDialog;
