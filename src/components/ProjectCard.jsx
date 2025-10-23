function ProjectCard({ title, image, description, tech }) {
  return (
    <div className="project">
      <img src={image} alt={title} className="project-img" />
      <h3>{title}</h3>
      <p>{description}</p>
      <span>{tech}</span>
    </div>
  );
}
export default ProjectCard;
