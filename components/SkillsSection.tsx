import ThreeScene from '@/components/ThreeScene';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: "React", level: 95, category: "Frontend" },
  { name: "Next.js", level: 95, category: "Frontend" },
  { name: "Vue.js", level: 75, category: "Frontend" },
  { name: "TypeScript", level: 85, category: "Language" },
  { name: "JavaScript", level: 95, category: "Language" },
{ name: "Three.js", level: 75, category: "Language" },
  { name: "Tailwind CSS", level: 90, category: "Styling" },
  { name: "HTML/CSS", level: 95, category: "Styling" },
  { name: "Git", level: 85, category: "Tools" },
  { name: "Node.js", level: 70, category: "Backend" },
];

export default function SkillsSection() {
  const getLevelLabel = (level: number) => {
    if (level >= 90) return "EXPERT";
    if (level >= 75) return "ADVANCED";
    if (level >= 60) return "INTERMEDIATE";
    return "BEGINNER";
  };

  const getBarColor = (level: number) => {
    if (level >= 90) return "from-cyan-400/80 to-blue-500/80";
    if (level >= 75) return "from-blue-400/80 to-purple-500/80";
    if (level >= 60) return "from-purple-400/80 to-pink-500/80";
    return "from-gray-400/80 to-gray-500/80";
  };

  return (
    <section id="skills" className="py-12 md:py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-3">
        <span className="text-blue-400">02.</span> Skills & Abilities
      </h2>
      <p className="text-gray-400 mb-6 md:mb-8 font-mono text-xs">[ CHARACTER STATS ]</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Left Column - Three.js Scene (hidden on mobile, visible on lg+) */}
        <div className="hidden lg:block">
          <div className="lg:sticky lg:top-24">
            <div className="w-full h-[500px] bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-lg border border-blue-500/20 overflow-hidden backdrop-blur-sm">
              <ThreeScene />
            </div>
            {/* Stats below the scene */}
            <div className="mt-4 bg-gray-900/40 backdrop-blur-md border border-blue-500/20 rounded-lg px-4 py-5">
              <div className="grid grid-cols-3 gap-3 font-mono text-[10px] text-center">
                <div>
                  <div className="text-gray-500 mb-0.5">SKILLS</div>
                  <div className="text-cyan-400 text-sm font-bold">{skills.length}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-0.5">AVG</div>
                  <div className="text-blue-400 text-sm font-bold">
                    {Math.round(skills.reduce((acc, s) => acc + s.level, 0) / skills.length)}%
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 mb-0.5">SPEC</div>
                  <div className="text-purple-400 text-sm font-bold">FRONTEND</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Stats */}
        <div className="w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 backdrop-blur-md border border-blue-500/20 rounded-t-lg px-3 md:px-4 py-2">
            <div className="flex flex-wrap justify-between items-center gap-2 font-mono text-xs">
              <span className="text-blue-400 text-[10px] sm:text-xs">▸ DEVELOPER.CLASS</span>
              <div className="flex gap-3 text-[10px] sm:text-xs">
                <span className="text-cyan-400">LVL 5</span>
                <span className="text-purple-400">XP: 18.2K/20K</span>
              </div>
            </div>
          </div>

          {/* Stats container */}
          <div className="bg-gray-900/40 backdrop-blur-md border border-blue-500/20 border-t-0 rounded-b-lg px-4 md:px-6 py-4">
            <div className="space-y-3">
              {skills.map((skill, index) => (
                <div key={skill.name} className="group">
                  {/* Skill info */}
                  <div className="flex justify-between items-center mb-1.5 gap-2">
                    <div className="flex items-center gap-1.5 md:gap-2 min-w-0 flex-1">
                      <span className="text-blue-400 font-mono text-[10px] sm:text-xs flex-shrink-0">▸</span>
                      <span className="text-white text-xs sm:text-sm font-medium group-hover:text-blue-400 transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[8px] sm:text-[10px] text-gray-500 font-mono uppercase hidden sm:inline">
                        {skill.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
                      <span className="text-cyan-400 font-mono text-[10px] sm:text-xs font-bold">
                        {skill.level}
                      </span>
                      <span className="text-[8px] sm:text-[10px] font-mono text-gray-400 min-w-[55px] sm:min-w-[70px] text-right">
                        {getLevelLabel(skill.level)}
                      </span>
                    </div>
                  </div>

                  {/* Glassy stat bar */}
                  <div className="relative h-3 sm:h-4 bg-gray-800/30 backdrop-blur-sm rounded-full border border-gray-700/30 overflow-hidden">
                    {/* Filled portion with glass effect */}
                    <div
                      className={`h-full bg-gradient-to-r ${getBarColor(
                        skill.level
                      )} backdrop-blur-sm transition-all duration-1000 ease-out relative overflow-hidden rounded-full`}
                      style={{
                        width: `${skill.level}%`,
                        animation: `fillBar 1.5s ease-out ${index * 0.08}s both`,
                      }}
                    >
                      {/* Glass shine */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-transparent"></div>
                      
                      {/* Animated shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                      
                      {/* Glowing edge */}
                      <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-white/60 shadow-[0_0_8px_2px_rgba(255,255,255,0.4)] rounded-full"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile stats (visible only on mobile) */}
          <div className="mt-4 bg-gray-900/40 backdrop-blur-md border border-blue-500/20 rounded-lg px-4 py-3 lg:hidden">
            <div className="grid grid-cols-3 gap-3 font-mono text-[10px] text-center">
              <div>
                <div className="text-gray-500 mb-0.5">SKILLS</div>
                <div className="text-cyan-400 text-sm font-bold">{skills.length}</div>
              </div>
              <div>
                <div className="text-gray-500 mb-0.5">AVG</div>
                <div className="text-blue-400 text-sm font-bold">
                  {Math.round(skills.reduce((acc, s) => acc + s.level, 0) / skills.length)}%
                </div>
              </div>
              <div>
                <div className="text-gray-500 mb-0.5">SPEC</div>
                <div className="text-purple-400 text-sm font-bold">FRONTEND</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fillBar {
          from {
            width: 0%;
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-shimmer {
          animation: shimmer 2.5s infinite;
        }
      `}</style>
    </section>
  );
}