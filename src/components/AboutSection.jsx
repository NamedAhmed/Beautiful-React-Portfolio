import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionate Web Developer.
            </h3>

            <p className="text-muted-foreground">
              With no formal training, I've honed my skills through self-study and
              hands-on experience, constantly seeking out new challenges and
              opportunities to learn.
            </p>

            <p className="text-muted-foreground">
              When I'm not coding, you can find me exploring the latest tech trends
              and tools, always eager to expand my knowledge and skills.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Contact Me
              </a>

            </div>
          </div>


          <div className="grid grid-cols-1 gap-6">

            
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text left">
                  <h4 className="font-semibold text-lg">
                    Web Development and Game Development
                  </h4>
                  <p className="text-muted-foreground">
                    I specialize in creating interactive web applications and immersive game experiences.
                  </p>
                </div>
              </div>

            </div>


            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text left">
                  <h4 className="font-semibold text-lg">
                    User Experience Design
                  </h4>
                  <p className="text-muted-foreground">
                    I specialize in creating user-centered designs that enhance the overall experience of web applications and games.
                  </p>
                </div>                
              </div>


            </div>



            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text left">
                  <h4 className="font-semibold text-lg">
                    Project Management
                  </h4>
                  <p className="text-muted-foreground">
                    I excel in managing projects from conception to completion, ensuring timely delivery and satisfaction.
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