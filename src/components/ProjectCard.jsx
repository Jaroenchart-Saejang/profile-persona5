import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import SkillTag from './SkillTag.jsx';

function ProjectCard({ project }) {
  return (
    <div className="project-card p-6">
      <div className="mb-4">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover border-2 border-accent"
        />
      </div>
      
      <h3 className="text-xl font-bold text-foreground mb-3">
        {project.title}
      </h3>
      
      <p className="text-foreground mb-4 leading-relaxed">
        {project.desc}
      </p>
      
      <div className="mb-6">
        {project.tech.slice(0, 3).map((tech) => (
          <SkillTag key={tech} skill={tech} />
        ))}
      </div>
      
      <div className="flex gap-3">
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer noopener"
          className="btn-primary flex-1 inline-flex items-center justify-center gap-2 text-center focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          <ExternalLink className="h-4 w-4" />
          Live
        </a>
        <a
          href={project.code}
          target="_blank"
          rel="noreferrer noopener"
          className="btn-secondary flex-1 inline-flex items-center justify-center gap-2 text-center focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          <Github className="h-4 w-4" />
          Code
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;