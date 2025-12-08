export default function ProjectsSection() {
    const projects = [
  {
    title: "3D Product Visualizer",
    description: "An interactive Three.js application that allows users to explore products in 3D space with realistic lighting and textures. Built with React Three Fiber for smooth performance and intuitive controls.",
    tech: ["Three.js", "React", "TypeScript", "WebGL"],
    github: "https://github.com/dalton-freeman",
    demo: "#",
    image: "🎨", // Placeholder emoji
  },
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive admin dashboard for managing online stores with real-time analytics, inventory tracking, and order management. Features responsive design and dark mode support.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/dalton-freeman",
    demo: "#",
    image: "📊",
  },
  {
    title: "AI Content Generator",
    description: "A web application that leverages AI to generate marketing copy, blog posts, and social media content. Includes customizable templates and tone controls for brand consistency.",
    tech: ["React", "Node.js", "OpenAI API", "MongoDB"],
    github: "https://github.com/dalton-freeman",
    demo: "#",
    image: "🤖",
  },
  {
    title: "Real-Time Collaboration Tool",
    description: "A collaborative workspace featuring live document editing, video conferencing, and team chat. Built with WebSocket technology for instant synchronization across all connected users.",
    tech: ["React", "WebSocket", "Node.js", "Redis"],
    github: "https://github.com/dalton-freeman",
    demo: "#",
    image: "💬",
  },
];
  return (
    
   <section id="projects" className="py-20">
  <h2 className="text-4xl font-bold mb-4">
    <span className="text-blue-400">04.</span> Featured Projects
  </h2>
  <p className="text-gray-400 mb-12">Some things I've built</p>
  
  <div className="space-y-24">
    {projects.map((project, index) => (
      <div
        key={index}
        className={`grid md:grid-cols-2 gap-8 items-center ${
          index % 2 === 1 ? 'md:flex-row-reverse' : ''
        }`}
      >
        {/* Project Image/Visual */}
        <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
          <div className="relative w-full h-80 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg border border-gray-700 overflow-hidden group hover:border-blue-500 transition-colors">
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/50 backdrop-blur-sm">
              <div className="text-8xl opacity-50 group-hover:scale-110 transition-transform">
                {project.image}
              </div>
            </div>
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        </div>

        {/* Project Details */}
        <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
          <div className="text-blue-400 text-sm font-mono mb-2">
            Featured Project
          </div>
          <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-lg mb-6 border border-gray-700/50">
            <p className="text-gray-300 leading-relaxed">
              {project.description}
            </p>
          </div>
          
          {/* Tech Stack */}
          <div className="flex flex-wrap gap-3 mb-6">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="text-sm text-gray-400 font-mono hover:text-blue-400 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="GitHub Repository"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="Live Demo"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
  );
}
