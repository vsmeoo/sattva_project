import SectionReveal from "./SectionReveal";

import profilePhoto from "@/assets/profile.png";

const AboutSection = () => (
  <section id="about" className="py-24 md:py-32 relative grain-overlay overflow-hidden">
    {/* Subtle background radial */}
    <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-3xl" />

    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <SectionReveal>
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left — Photo with decorative ring */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative">
              {/* Mustard decorative ring behind */}
              <div className="absolute -inset-3 rounded-full border-2 border-accent/30 border-dashed" />
              <div className="absolute -inset-6 rounded-full border border-primary/10" />
              <div className="w-52 h-52 md:w-64 md:h-64 rounded-full bg-secondary border-2 border-border/60 flex items-center justify-center shadow-lg relative overflow-hidden">
                <img src={profilePhoto} alt="Sowmya Reddy Gujjula" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Right — Bio */}
          <div className="md:col-span-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-accent" />
              <p className="text-accent font-medium text-sm uppercase tracking-widest">
                About the Psychologist
              </p>
            </div>

            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2">
              Meet Sowmya Reddy Gujjula
            </h2>
            <p className="text-primary font-medium mb-6">
              Counseling Psychologist · MSc Psychology
            </p>

            <p className="text-muted-foreground leading-relaxed mb-4 text-base md:text-lg">
              With over nine years of clinical experience spanning India and Australia,
              Sowmya founded Sattva Counseling and Remedials in 2017 to deliver private,
              structured therapy in Hyderabad. Her background includes extensive work
              as a school counselor and certified practitioner of evidence-based methods.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-base md:text-lg">
              Sessions are built on genuine confidentiality, professional distance without
              detachment, and a therapeutic framework adapted to each client's reality —
              whether that involves personal challenges, relationship dynamics, or a
              child's developmental needs.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-6">
              {["MSc Psychology — MKU", "9+ Years Clinical", "India & Australia", "School Counselor"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full bg-primary/[0.08] text-primary text-sm font-medium border border-primary/15"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Signature-style element */}
            <p className="font-heading italic text-muted-foreground/60 text-lg">
              — Sowmya Reddy Gujjula
            </p>
          </div>
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default AboutSection;
