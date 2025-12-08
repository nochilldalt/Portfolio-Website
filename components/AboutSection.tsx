export default function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-blue-400">01.</span> About Me
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              I'm Dalton, a frontend developer based in Alabama. I started my journey with a 12-week 
              coding bootcamp in 2019 and have been building web applications professionally ever since.
            </p>
            <p>
              I've worked across different tech stacks - from WordPress and PHP to ASP.NET, and now 
              primarily focus on modern JavaScript frameworks. Currently, I'm building Next.js 
              applications at Morris Group International, where I work on dashboard apps and platforms 
              serving multiple manufacturing and engineering subsidiaries.
            </p>
            <p>
              Outside of work, I'm exploring Swift development for iOS and building side projects to 
              expand my skills. I'm passionate about creating clean, performant web experiences.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="w-full h-80 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-lg backdrop-blur-sm"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 bg-gray-800/60 backdrop-blur-md rounded-lg border-2 border-gray-700/50 flex items-center justify-center shadow-2xl">
              <span className="text-8xl">👨‍💻</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
