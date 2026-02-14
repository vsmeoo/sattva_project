import { motion } from "framer-motion";
import { Award, Calendar, Globe, Star, Heart } from "lucide-react";

const credentials = [
  { icon: Award, label: "9+ Years Experience" },
  { icon: Calendar, label: "Established 2017" },
  { icon: Globe, label: "India & Australia" },
  { icon: Star, label: "4.9 Client Rating" },
  { icon: Heart, label: "LGBTQ+ Friendly" },
];

const TrustStrip = () => (
  <section className="relative py-6 bg-mint overflow-hidden">
    <div className="container mx-auto px-4 md:px-8">
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
        {credentials.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex items-center gap-2.5"
          >
            <c.icon className="w-4 h-4 text-primary" strokeWidth={2} />
            <span className="text-sm font-medium text-foreground/70 tracking-wide">
              {c.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustStrip;
