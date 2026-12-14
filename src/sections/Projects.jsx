
import { useState } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  X,
  Code2,
  Layers3,
} from 'lucide-react';

import projects from '../data/projects';
import './Projects.css';

const filters = ['All', 'Frontend', 'Full-Stack'];

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => {
          if (activeFilter === 'Frontend') {
            return project.category === 'Frontend Development';
          }

          if (activeFilter === 'Backend') {
            return project.category === 'Backend Development';
          }

          if (activeFilter === 'Full-Stack') {
            return project.category === 'Full-Stack Development';
          }

          return false;
        });

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImage(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveImage(0);
  };

  const changeImage = (direction) => {
    const screenshots = selectedProject?.screenshots || [];
    const total = screenshots.length;

    if (total <= 1) return;

    setActiveImage((current) =>
      (current + direction + total) % total
    );
  };

  return (
    <section className="projects" id="projects">
      <div className="projects-top">
        <span className="section-label">
          <span></span>EXPLORE MY WORK
        </span>

        <span className="projects-index">02 / PROJECTS</span>
      </div>

      <div className="projects-heading">
        <div>
          <h2>Things I've worked on.</h2>
        </div>
      </div>

      <div className="projects-toolbar">
        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter ? 'active' : ''
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => {
          const screenshots = project.screenshots || [];
          const hasScreenshot = screenshots.length > 0;

          return (
            <article
              className="project-card"
              key={project.id}
              onClick={() => openProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  openProject(project);
                }
              }}
            >
              <div className="project-preview">
                <div className="project-preview-top">
                  <span>{project.shortTitle}</span>
                  <span>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {hasScreenshot ? (
                  <div className="project-card-image">
                    <img
                      src={screenshots[0]}
                      alt={`${project.title} application preview`}
                    />

                    {screenshots.length > 1 && (
                      <span className="project-image-count">
                        +{screenshots.length - 1} more
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="project-preview-center">
                    <div className="project-preview-icon">
                      <Layers3 size={30} />
                    </div>

                    <span>APPLICATION PREVIEW</span>
                    <small>Screenshots coming soon</small>
                  </div>
                )}

                <div className="project-preview-bottom">
                  <span>{project.category.toUpperCase()}</span>
                  <Code2 size={16} />
                </div>

                <div className="project-open-icon">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="project-card-content">
                <div className="project-card-title">
                  <div>
                    <span className="project-category">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>
                  </div>

                  <ArrowUpRight size={19} />
                </div>

                {project.client && (
                  <span className="project-client">
                    {project.client}
                  </span>
                )}

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}

                  {project.technologies.length > 4 && (
                    <span>
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="projects-empty">
          More {activeFilter.toLowerCase()} projects
          will be added soon.
        </div>
      )}

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={closeProject}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-header">
              <span>PROJECT DETAILS</span>

              <button
                onClick={closeProject}
                aria-label="Close project details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="project-modal-body">
              <span className="project-category">
                {selectedProject.category}
              </span>

              <h2 id="project-modal-title">
                {selectedProject.title}
              </h2>

              {selectedProject.client && (
                <span className="project-client">
                  {selectedProject.client}
                </span>
              )}

              <p>{selectedProject.description}</p>

              <div className="project-modal-gallery">
                {selectedProject.screenshots?.length > 0 ? (
                  <>
                    <img
                      src={selectedProject.screenshots[activeImage]}
                      alt={`${selectedProject.title} screenshot ${activeImage + 1}`}
                    />

                    {selectedProject.screenshots.length > 1 && (
                      <div className="gallery-controls">
                        <button
                          onClick={() => changeImage(-1)}
                          aria-label="Previous screenshot"
                        >
                          <ArrowLeft size={18} />
                        </button>

                        <span>
                          {activeImage + 1} /{' '}
                          {selectedProject.screenshots.length}
                        </span>

                        <button
                          onClick={() => changeImage(1)}
                          aria-label="Next screenshot"
                        >
                          <ArrowRight size={18} />
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="project-gallery-placeholder">
                    <Layers3 size={36} />
                    <span>APPLICATION SCREENSHOTS</span>
                    <small>
                      Project images will be added here.
                    </small>
                  </div>
                )}
              </div>

              <div className="project-modal-details">
                <div>
                  <h4>MY CONTRIBUTION</h4>
                  <p>{selectedProject.contribution}</p>
                </div>

                <div>
                  <h4>TECHNOLOGIES</h4>

                  <div className="project-tags">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                {selectedProject.status && (
                  <div>
                    <h4>PROJECT STATUS</h4>
                    <p>{selectedProject.status}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
