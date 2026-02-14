import SectionReveal from "./SectionReveal";
import { MapPin, Phone, Clock, IndianRupee } from "lucide-react";

const ClinicInfoSection = () => (
  <section id="contact" className="py-24 md:py-32 bg-background relative grain-overlay overflow-hidden">
    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/[0.03] blur-3xl" />
    
    <div className="container mx-auto px-4 md:px-8 relative z-10">
      <SectionReveal>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-accent" />
          <p className="text-accent font-medium text-sm uppercase tracking-widest">
            Visit Us
          </p>
        </div>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-12">
          Clinic Information
        </h2>
      </SectionReveal>

      <div className="grid lg:grid-cols-12 gap-10">
        <SectionReveal className="lg:col-span-5">
          <div className="space-y-8">
            {[
              {
                icon: MapPin,
                title: "Address",
                content: (
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Loukya Heights, 4th Floor<br />
                    Above Canara Bank<br />
                    Botanical Garden Road<br />
                    Kondapur, Hyderabad – 500084
                  </p>
                ),
              },
              {
                icon: Phone,
                title: "Phone",
                content: (
                  <a href="tel:+918885253092" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                    +91 88852 53092
                  </a>
                ),
              },
              {
                icon: IndianRupee,
                title: "Consultation Fee",
                content: <p className="text-muted-foreground text-sm">₹1,900 per session</p>,
              },
              {
                icon: Clock,
                title: "Hours",
                content: (
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Mon – Fri: 9:30 AM – 6:30 PM<br />
                    Saturday: 9:00 AM – 6:30 PM<br />
                    Sunday: Closed
                  </p>
                ),
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{item.title}</h3>
                  {item.content}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal delay={0.15} className="lg:col-span-7">
          <div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border/40">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.917020654416!2d78.3432597751667!3d17.4636852834366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb934302b608cd%3A0x8220168bf180afbc!2sSattva%20Counseling%20Hyderabad-%20Sowmya%20Reddy%20Gujjula!5e0!3m2!1sen!2sin!4v1771064433834!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0, borderRadius: "16px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sattva Counseling Location"
              />
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default ClinicInfoSection;
