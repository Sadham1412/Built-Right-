
import {
  MapPin,
  Ruler,
  CalendarDays,
  ArrowRight
} from "lucide-react";

import "./Projects.css";

function Projects() {

  const projects = [
    {
      category: "COMMERCIAL",
      title: "Metro Office Complex",
      location: "New York, USA",
      area: "50,000 Sq Ft",
      year: "2024",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
    },
    {
      category: "RESIDENTIAL",
      title: "Luxury Villa",
      location: "Los Angeles, USA",
      area: "8,200 Sq Ft",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9"
    },
    {
      category: "INDUSTRIAL",
      title: "Global Logistics Warehouse",
      location: "Houston, USA",
      area: "120,000 Sq Ft",
      year: "2023",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
    },
    {
      category: "RENOVATION",
      title: "Heritage Building Renovation",
      location: "Chicago, USA",
      area: "35,000 Sq Ft",
      year: "2023",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">

        <div>
          <span className="section-label">OUR PROJECTS</span>

          <h2>
            Built with Precision.
            <br />
            Delivered with Pride.
          </h2>
        </div>

        <button
          type="button"
          className="view-projects-btn"
          onClick={() => {
            window.location.hash = "projects";
          }}
        >
          View All Projects
          <ArrowRight size={16} />
        </button>

      </div>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-image">

              <img
                src={project.image}
                alt={project.title}
              />

              <span className="project-category">
                {project.category}
              </span>

            </div>

            <div className="project-info">

              <h3>{project.title}</h3>

              <div className="project-location">
                <MapPin size={13} />
                <span>{project.location}</span>
              </div>

              <div className="project-details">

                <span>
                  <Ruler size={13} />
                  {project.area}
                </span>

                <span>
                  <CalendarDays size={13} />
                  {project.year}
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
