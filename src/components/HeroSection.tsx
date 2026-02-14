import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

import heroImage from "@/assets/hero.png";

const HeroSection = () => (
  <section className="relative min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden grain-overlay">
    {/* Background */}
    <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

    {/* Decorative organic shapes */}
    <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] organic-shape bg-primary/[0.06] blur-2xl" />
    <div className="absolute bottom-[15%] left-[10%] w-64 h-64 rounded-full bg-accent/[0.08] blur-2xl" />

    {/* Floating mustard accent */}
    <motion.div
      animate={{ y: [-8, 8, -8] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[30%] right-[15%] w-16 h-16 rounded-full bg-accent/20 hidden lg:block"
    />
    <motion.div
      animate={{ y: [6, -10, 6] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-[25%] right-[25%] w-8 h-8 rounded-full bg-primary/15 hidden lg:block"
    />

    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left content — spans 7 cols */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="lg:col-span-7 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-accent" />
            <p className="text-muted-foreground font-medium text-sm tracking-widest uppercase">
              Est. 2017 · Kondapur, Hyderabad
            </p>
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-foreground leading-[1.1] mb-8">
            Confidential, Structured Counseling for{" "}
            <span className="text-primary">Real-Life</span> Challenges.
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
            A private practice where qualified therapeutic support meets practical,
            evidence-based methods — for individuals, couples, and children.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">Book Appointment</a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#services">View Services</a>
            </Button>
          </div>
        </motion.div>

        {/* Right — asymmetric image placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="lg:col-span-5 hidden lg:block"
        >
          <div className="relative">
            {/* Background organic shape */}
            <div className="absolute -inset-4 organic-shape bg-primary/[0.08]" />
            {/* Image container */}
            <div
              className="relative w-full aspect-[4/5] rounded-[2rem_4rem_2rem_4rem] bg-secondary/80 border border-border/40 flex items-center justify-center overflow-hidden"
              style={{ boxShadow: "var(--shadow-elevated)" }}
            >
              <img src={heroImage} alt="Clinic Interior" className="w-full h-full object-cover" />
            </div>
            {/* Mustard floating accent */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-2xl bg-accent/20 -z-10 animate-float" />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
