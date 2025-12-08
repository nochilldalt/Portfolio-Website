export default function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-block mb-4">
          <span className="text-blue-400 font-mono text-sm">04. What's Next?</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
        <p className="text-gray-300 mb-8 leading-relaxed">
          Whether you want to discuss a project, have a question, or just want to connect,
          feel free to reach out. I'm always interested in hearing about new opportunities
          and collaborations.
        </p>
        <a
          href="mailto:dfree.1716@gmail.com"
          className="inline-block px-8 py-3 border-2 border-blue-400 text-blue-400 hover:bg-blue-400/10 rounded-lg font-semibold transition-colors"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
