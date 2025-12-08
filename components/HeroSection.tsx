import SocialLinks from './SocialLinks';

export default function HeroSection() {
  return (
    <section className="pt-32 pb-15 min-h-screen flex flex-col justify-center">
      <div className="space-y-6">
        <div className="inline-block">
          <span className="text-blue-400 font-mono text-xl">Hi, my name is</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-bold">
          Dalton Freeman
        </h1>
        <h2 className="text-3xl font-bold text-gray-400">
          Full-stack developer, frontend focused.
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
          I'm a full-stack developer with 5 years of experience, specializing in frontend development
          with React, Next.js, and TypeScript. Currently developing dashboard applications and 
          web platforms at Morris Group International, with a focus on clean UI and solid user experiences.
        </p>
        <div className="flex flex-col gap-4">
          <SocialLinks />
        </div>
        <div className="pt-4">
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
          >  
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
