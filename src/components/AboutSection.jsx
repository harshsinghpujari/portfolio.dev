import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl" >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-18 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold" style={{ fontFamily: 'Roboto Mono, sans-serif' }}>
              Building digital experiences that feel seamless and thoughtful
            </h3>

            <p className="text-muted-foreground">
             I’m Himanshu Singh, a passionate Full Stack Developer exploring both the creative and logical sides of web development.
            </p>
            <p className="text-muted-foreground">
             I specialize in the MERN stack and Java, and enjoy working on everything from designing clean user interfaces to building efficient backend systems.
            </p>

            <p className="text-muted-foreground">
              I’m currently seeking opportunities to contribute, learn, and grow as a developer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href=""
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg" style={{ fontFamily: 'Roboto Mono, sans-serif' }}> Full Stack Development</h4>
                  <p className="text-muted-foreground">
                   Building scalable and responsive web applications using React, Node.js, Express, and MongoDB.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg" style={{ fontFamily: 'Roboto Mono, sans-serif' }}>UI/UX Design</h4>
                  <p className="text-muted-foreground">
                    Turning complex ideas into intuitive and minimal user interfaces.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg " style={{ fontFamily: 'Roboto Mono, sans-serif' }}>Continuous Learning</h4>
                  <p className="text-muted-foreground">
                    Exploring new technologies and frameworks to grow as a developer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};