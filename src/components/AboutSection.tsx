import SectionReveal from "./SectionReveal";

const AboutSection = () => (
  <section id="about" className="py-20 md:py-28">
    <div className="container mx-auto px-4 md:px-8">
      <SectionReveal>
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Photo placeholder */}
          <div className="flex justify-center">
            <div className="w-56 h-56 md:w-64 md:h-64 rounded-full bg-secondary border-4 border-primary/20 flex items-center justify-center shadow-lg">
              <span className="text-muted-foreground text-sm">Profile Photo</span>
            </div>
          </div>

          {/* Bio */}
          <div className="md:col-span-2">
            <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">
              About the Psychologist
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Sowmya Reddy Gujjula
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Counseling Psychologist with an MSc in Psychology from Madurai Kamaraj University and over 9 years of clinical experience across India and Australia. A former school counselor, Sowmya founded Sattva Counseling and Remedials in 2017 to provide accessible, evidence-based therapy in Hyderabad.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Her practice is built on confidentiality, structured therapeutic methods, and creating a genuinely non-judgmental space. Whether you're navigating personal challenges, relationship difficulties, or your child's developmental needs — sessions are tailored to your specific situation.
            </p>
            <div className="flex flex-wrap gap-3">
              {["9+ Years Experience", "India & Australia", "Founder since 2017", "MSc Psychology"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default AboutSection;
