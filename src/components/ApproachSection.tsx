import SectionReveal from "./SectionReveal";

const steps = [
  {
    num: "01",
    title: "Initial Consultation",
    desc: "A confidential first session to understand your concerns, history, and what you hope to achieve through therapy.",
  },
  {
    num: "02",
    title: "Assessment",
    desc: "When needed, standardized assessments help build a clearer picture of specific challenges or conditions.",
  },
  {
    num: "03",
    title: "Personalized Therapy Plan",
    desc: "A structured plan tailored to your goals, using evidence-based approaches suited to your situation.",
  },
  {
    num: "04",
    title: "Ongoing Support",
    desc: "Regular sessions with progress reviews, adjustments, and practical tools you can apply between appointments.",
  },
];

const ApproachSection = () => (
  <section id="approach" className="py-20 md:py-28">
    <div className="container mx-auto px-4 md:px-8">
      <SectionReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">
            Our Process
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            How Therapy Works at Sattva
          </h2>
        </div>
      </SectionReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <SectionReveal key={step.num} delay={i * 0.1}>
            <div className="relative">
              <span className="text-5xl font-heading font-bold text-primary/10">
                {step.num}
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground mt-2 mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ApproachSection;
