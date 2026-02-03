import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import pythonGif from '../../assets/icons8-python.gif';
import javaGif from '../../assets/icons8-java.gif';
import htmlImg from '../../assets/icons8-html-48.png';
import tailwindImg from '../../assets/icons8-tailwind-css-48.png';
import cloudflareImg from '../../assets/icons8-cloudflare-24.png';
import csharpImg from '../../assets/icons8-c-48.png';

const ProjectContent = () => {
  const projects = [
    {
      title: "Animal Subspecies Recognition",
      year: "2024",
      description: "Developed a CNN-based deep learning model for bear subspecies classification using advanced neural network architectures.",
      technologies: ["Python", "Jupyter Notebook", "pandas", "ResNet50", "DenseNet121", "MobileNetV3"],
      images: [pythonGif],
      github: "https://github.com/SyedJibril",
      demo: ""
    },
    {
      title: "Event Booking Management System",
      year: "2024",
      description: "Built a comprehensive event reservation platform with full booking management capabilities and modern UI.",
      technologies: ["Java", "Apache", "NetBeans", "HTML", "Tailwind CSS", "Cloudflare"],
      images: [javaGif, htmlImg, tailwindImg, cloudflareImg],
      github: "https://github.com/SyedJibril",
      demo: ""
    },
    {
      title: "Business Apparel Website",
      year: "2024",
      description: "Created a professional e-commerce platform for business apparel with full shopping cart and checkout functionality.",
      technologies: ["C#", "ASP.NET", "Visual Studio", "Tailwind CSS", "HTML"],
      images: [csharpImg, htmlImg, tailwindImg],
      github: "https://github.com/SyedJibril",
      demo: ""
    }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4 text-[#333]">My Projects</h2>
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div 
            key={index}
            className="border-2 border-[#333] rounded-lg p-4 hover:shadow-lg transition-shadow bg-white"
          >
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-[#b56edc]">{project.title}</h3>
                  <span className="text-xs text-[#888] font-semibold">{project.year}</span>
                </div>
                <p className="text-sm text-[#555] mb-3">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="text-xs px-2.5 py-1.5 bg-[#b56edc] text-white rounded-md font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {project.images && project.images.length > 0 && (
                  <div className="flex gap-3 mb-3">
                    {project.images.map((img, imgIndex) => (
                      <img key={imgIndex} src={img} alt={project.title} className="w-12 h-12 object-contain" />
                    ))}
                  </div>
                )}
                
                <div className="flex gap-3">
                  {project.github && (
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-[#333] hover:text-[#b56edc] transition-colors"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a 
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-[#333] hover:text-[#b56edc] transition-colors"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectContent;

