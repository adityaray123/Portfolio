import { ArrowRight, ExternalLink, Github } from "lucide-react";
import React from "react";

const projects = [
  {
    id: 1,
    title: "SaaS Landing Page",
    description:
      "Clean, modern landing page built with React and TailwindCSS. Converts visitors with sleek UI and smooth scroll animations.",
    image: "/projects/project1.png",
    tags: ["React", "TailwindCSS", "Figma"],
    demoUrl: "#",
    githubUrl: "#",
  },

  {
    id: 2,
    title: "Full Restaurant Website",
    description:
      "Responsive restaurant site using React and TailwindCSS. Features menu sections, reservation prompts, and elegant design.",
    image: "/projects/project2.png",
    tags: ["React", "TailwindCSS", "Figma"],
    demoUrl: "#",
    githubUrl: "#",
  },

  {
    id: 3,
    title: "Spotify Clone",
    description:
      "A stylish music streaming app with playlist creation, track browsing, and smooth playback—all using HTML, CSS and JAVASCRIPT",
    image: "/projects/project3.png",
    tags: ["HTML", "CSS", "Javascript"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p>
          A growing suite of full-stack web apps crafted with care—each one
          tackling real-world challenges with clean code, secure flows, and
          intuitive UX. Whether it's payments, auth, or credit logic, these
          projects are where persistence meets production.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                     {project.tags.map((tag,key)=>(
                      <span key={key} className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 border bg-secondary text-secondary-foreground">
                          {tag}
                      </span>
                     ))}
                  </div>
              

              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
              <div className="flex justify-between items-center">
                        <div className="flex space-x-3">
                          <a target="_blank" href={project.demoUrl} className="text-foreground/80 hover:text-primary transition-colors duration-300"><ExternalLink size={20}/></a>
                          <a target="_blank" href={project.githubUrl} className="text-foreground/80 hover:text-primary transition-colors duration-300"><Github size={20}/></a>
                        </div>
              </div>
              </div>
            </div>
          ))}
          
        </div>

          <div className="text-center mt-12">
            <a target="_blank" href="https://github.com/adityaray123" className="cosmic-button w-fit flex items-center mx-auto gap-2">Check My Github <ArrowRight size={16}/></a>
          </div>
      </div>
    </section>
  );
};

export default Projects;
