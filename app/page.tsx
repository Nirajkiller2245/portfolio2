import ScrollyCanvas from './components/ScrollyCanvas';
import OverlayText from './components/OverlayText';
import ProjectCard from './components/ProjectCard';

export default function Home() {
  return (
    <main className="relative w-full">
      <ScrollyCanvas />

      {/* Scrollable Content Container */}
      <div className="relative z-10 w-full text-white">

        {/* Intro Section */}
        <OverlayText>
          <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-tighter">
            Anand Gupta
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl font-light">
            Digital Marketing & Web Developer
          </p>
          <div className="mt-8 text-white/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            I am a beginner digital marketer and web developer with knowledge of Meta Ads, Google Ads, content creation, AI tools, and web development using Python & PHP. I am learning AI automation and building AI agents for business growth.
          </div>
        </OverlayText>

        {/* Projects Section */}
        <OverlayText className="!justify-start pt-24">
          <h2 className="text-4xl md:text-6xl font-semibold mb-12">
            Selected Work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl px-4">
            <ProjectCard
              title="MatrixPrintStudio.shop"
              description="eCommerce Store (Dropshipping). Built with WordPress and integrated AI tools. Managed Meta Ads for product promotion."
              tags={['WordPress', 'Meta Ads', 'AI Tools']}
              href="https://wa.me/916388971912"
              imageSrc="/images/ecommerce.png"
            />

            <ProjectCard
              title="Web Development"
              description="Specializing in Python and PHP web solutions, creating responsive and dynamic applications."
              tags={['Python', 'PHP', 'Web Dev']}
              href="https://wa.me/916388971912"
              imageSrc="/images/webdev.png"
            />

            <ProjectCard
              title="AI Automation Agent"
              description="Building agents for business growth using n8n and Python."
              tags={['Python', 'n8n', 'AI']}
              href="https://wa.me/916388971912"
              imageSrc="/images/ai.png"
            />
          </div>
        </OverlayText>

        {/* Process Section */}
        <OverlayText className="!justify-start pt-24">
          <h2 className="text-4xl md:text-6xl font-semibold mb-12">
            How I Work
          </h2>
          <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full text-left">
            {[
              "01. Understand your goal",
              "02. Plan & strategy",
              "03. Build & design",
              "04. Test & launch",
              "05. Support & growth"
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="text-xl font-mono text-blue-300">{(i + 1).toString().padStart(2, '0')}</div>
                <div className="text-lg md:text-xl text-white/90">{step.split('. ')[1]}</div>
              </div>
            ))}
            <a href="/process" className="text-blue-300 mt-4 hover:underline text-center md:text-left">
              View detailed process →
            </a>
          </div>
        </OverlayText>

        {/* Contact / End */}
        <OverlayText>
          <h2 className="text-4xl md:text-6xl font-semibold mb-6">
            Let's Collaborate
          </h2>
          <a
            href="https://wa.me/916388971912"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-black text-lg font-medium rounded-full hover:bg-white/90 transition-colors"
          >
            Get In Touch
          </a>
        </OverlayText>

        {/* Extra space to ensure we can scroll to the end of the animation */}
        <div className="h-[50vh]" />

      </div>
    </main>
  );
}
