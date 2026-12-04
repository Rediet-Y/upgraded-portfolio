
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

const filters = ['All', 'Frontend', 'Backend', 'Full-Stack'];

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImage(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveImage(0);
  };

  const changeImage = (direction) => {
    const total = selectedProject.screenshots.length;

    setActiveImage((current) =>
      (current + direction + total) % total
    );
  };

  return (
    <section className="projects" id="projects">
      <div className="projects-top">
        <span className="section-label">
          <span></span> SELECTED WORK
        </span>

        <span className="projects-index">02 / PROJECTS</span>
      </div>

      <div className="projects-heading">
        <div>
          <h2>
            Things I've
            <br />
            <span>built.</span>
          </h2>
        </div>

        <p>
          A collection of applications and digital solutions
          I've contributed to, built, and developed along
          my engineering journey.
        </p>
      </div>

      <div className="projects-toolbar">
        <span>EXPLORE MY WORK</span>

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
        {filteredProjects.map((project, index) => (
          <article
            className="project-card"
            key={project.id}
            onClick={() => openProject(project)}
          >
            <div className="project-preview">
              <div className="project-preview-top">
                <span>{project.shortTitle}</span>
                <span>0{index + 1}</span>
              </div>

              <div className="project-preview-center">
                <div className="project-preview-icon">
                  <Layers3 size={30} />
                </div>

                <span>APPLICATION PREVIEW</span>
                <small>
                  Screenshots coming soon
                </small>
              </div>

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
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="projects-empty">
          More {activeFilter.toLowerCase()} projects
          will be added soon.
        </div>
      )}

      <div className="projects-footer">
        <span>
          MORE PROJECTS WILL BE ADDED AS THE COLLECTION GROWS.
        </span>
      </div>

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

              <p>{selectedProject.description}</p>

              <div className="project-modal-gallery">
                {selectedProject.screenshots.length > 0 ? (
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
                  <h4>KEY FEATURES</h4>
                  <ul>
                    {selectedProject.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4>TECHNOLOGIES</h4>
                  <div className="project-tags">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
