export default function ExperienceSection() {
  const experiences = [
    {
      company: "Morris Group International",
      role: "Frontend Developer",
      period: "May 2024 - Present",
      location: "Remote",
      description: [
        "Develop and maintain Morris Group Online (MGO), a Next.js platform and managed 20+ manufacturing and engineering subsidiary websites",
        "Built dashboard applications including RepLogin (sales portal) and EISCloud (client portal) with comprehensive analytics integration",
        "Modernized legacy codebases by converting from view-based architecture to Next.js page-based routing",
        "Implemented custom design systems with brand-specific Tailwind CSS utilities across multiple client portals",
      ],
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Power BI"],
    },
    {
      company: "doTERRA",
      role: "Full Stack Web Developer",
      period: "February 2022 - May 2024",
      location: "Auburn, AL",
      description: [
        "Worked with a medium-sized team to maintain 2 of the company's websites for international markets",
        "Collaborated closely with QA and BA teams to deliver features users wanted",
        "Documented all changes in a clear format for other developers to follow",
        "Improved existing code to optimize performance",
      ],
      tech: ["React", "JavaScript", "ColdFusion", "Semantic UI"],
    },
    {
      company: "SACS Software",
      role: "Web Developer",
      period: "February 2021 - February 2022",
      location: "Alexander City, AL",
      description: [
        "Developed websites and web applications using ASP.NET and VB.Net",
        "Worked closely with clients to design their websites and logos",
        "Diagnosed issues within web applications",
        "Installed SSL certificates and created DNS records for client servers",
      ],
      tech: ["ASP.NET", "VB.Net", "SQL"],
    },
    {
      company: "Webster Technology Group",
      role: "Web Developer",
      period: "August 2020 - January 2021",
      location: "Jacksonville, FL",
      description: [
        "Developed websites using WordPress and PHP",
        "Purchased domain names and hosting packages for websites",
        "Maintained websites with various updates and optimization practices",
      ],
      tech: ["WordPress", "PHP", "HTML/CSS"],
    },
  ];

  return (
    <section id="experience" className="py-20">
      <h2 className="text-4xl font-bold mb-12">
        <span className="text-blue-400">03.</span> Work Experience
      </h2>

      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="relative pl-8 border-l-2 border-gray-700 hover:border-blue-500 transition-colors"
          >
            {/* Timeline dot */}
            <div className="absolute left-0 top-0 w-4 h-4 -ml-[9px] rounded-full bg-blue-500 border-4 border-gray-950"></div>

            <div className="space-y-3">
              {/* Header */}
              <div>
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <div className="flex flex-wrap gap-2 items-center text-gray-400 mt-1">
                  <span className="text-blue-400 font-semibold">{exp.company}</span>
                  <span>•</span>
                  <span>{exp.period}</span>
                  <span>•</span>
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Description */}
              <ul className="space-y-2 text-gray-300">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-blue-400 mt-1.5">▹</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 pt-2">
                {exp.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-full text-gray-400 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}