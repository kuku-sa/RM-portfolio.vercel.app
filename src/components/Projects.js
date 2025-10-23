import ProjectCard from './ProjectCard';

// Import images
import netflixImg from '../assets/resizedNetflix.jpg';
import amazonImg from '../assets/resizedAmazon.jpg';
import forumImg from '../assets/resizedEvangadi.jpg';

function Projects() {
  return (
    <section id="projects" className="section projects">
      <h2>Projects</h2>
      <div className="project-list">
        <ProjectCard
          title="Netflix Clone"
          image={netflixImg}
          description="A fully responsive Netflix clone built with React."
          tech="React, TMDB API, CSS"
        />
        <ProjectCard
          title="Amazon Clone"
          image={amazonImg}
          description="E-commerce site with product and cart functionality."
          tech="React, Node.js, Express, MySQL, CSS"
        />
        <ProjectCard
          title="Forum App"
          image={forumImg}
          description="Q&A forum, authentication and user management."
          tech="React, Node.js, Express, MySQL, CSS"
        />
      </div>
    </section>
  );
}
export default Projects;
