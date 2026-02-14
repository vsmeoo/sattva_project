import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* Animated gradient bg */}
    <div
      className="absolute inset-0 animate-gradient-shift"
      style={{
        background: "var(--gradient-hero)",
        backgroundSize: "200% 200%",
      }}
    />
    {/* Subtle decorative circles */}
    <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
    <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />

    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p className="text-primary font-medium mb-4 tracking-wide text-sm uppercase">
            Est. 2017 · Kondapur, Hyderabad
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Confidential Counseling for Individuals, Couples & Children
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
            A structured, non-judgmental space where you can work through life's challenges with a qualified counseling psychologist — in person or online.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">Book Appointment</a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#services">Explore Services</a>
            </Button>
          </div>
        </motion.div>

        {/* Placeholder for clinic image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:flex items-center justify-center"
        >
          <div className="w-full max-w-md aspect-[4/5] rounded-2xl bg-secondary/60 border border-border flex items-center justify-center">
            <span className="text-muted-foreground text-sm">Clinic Image</span>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
