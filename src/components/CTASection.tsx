import { Button } from "@/components/ui/button";
import SectionReveal from "./SectionReveal";

const CTASection = () => (
  <section className="py-24 md:py-32 relative overflow-hidden bg-mint grain-overlay">
    <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/[0.05] blur-3xl" />
    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-accent/[0.06] blur-3xl" />
    
    <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
      <SectionReveal>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-12 h-[2px] bg-accent" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            Begin a Conversation That Moves You Forward.
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
            Whether you need support for yourself, your relationship, or your child — 
            reaching out is the hardest part. We make the rest straightforward.
          </p>
          <Button variant="hero" size="lg" asChild>
            <a href="tel:+918885253092">Schedule an Appointment</a>
          </Button>
        </div>
      </SectionReveal>
    </div>
  </section>
);

export default CTASection;
