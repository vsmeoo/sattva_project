import { Button } from "@/components/ui/button";
import SectionReveal from "./SectionReveal";

const CTASection = () => (
  <section className="py-20 md:py-28 bg-primary/5">
    <div className="container mx-auto px-4 md:px-8 text-center">
      <SectionReveal>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 max-w-2xl mx-auto">
          Take the First Step Toward Better Mental Well-Being
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
          Whether you need support for yourself, your relationship, or your child — reach out today.
        </p>
        <Button variant="hero" size="lg" asChild>
          <a href="tel:+918885253092">Schedule an Appointment</a>
        </Button>
      </SectionReveal>
    </div>
  </section>
);

export default CTASection;
