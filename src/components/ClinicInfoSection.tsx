import SectionReveal from "./SectionReveal";
import { MapPin, Phone, Clock, IndianRupee } from "lucide-react";

const ClinicInfoSection = () => (
  <section id="contact" className="py-20 md:py-28">
    <div className="container mx-auto px-4 md:px-8">
      <SectionReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">
            Visit Us
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Clinic Information
          </h2>
        </div>
      </SectionReveal>

      <div className="grid lg:grid-cols-2 gap-10">
        <SectionReveal>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Address</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Loukya Heights, 4th Floor<br />
                  Above Canara Bank<br />
                  Botanical Garden Road<br />
                  Kondapur, Hyderabad – 500084
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Phone</h3>
                <a href="tel:+918885253092" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  +91 88852 53092
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <IndianRupee className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Consultation Fee</h3>
                <p className="text-muted-foreground text-sm">₹1,900 per session</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">Hours</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Mon – Fri: 9:30 AM – 6:30 PM<br />
                  Saturday: 9:00 AM – 6:30 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <div className="rounded-xl overflow-hidden shadow-md border border-border/60">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.917020654416!2d78.3432597751667!3d17.4636852834366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb934302b608cd%3A0x8220168bf180afbc!2sSattva%20Counseling%20Hyderabad-%20Sowmya%20Reddy%20Gujjula!5e0!3m2!1sen!2sin!4v1771064433834!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sattva Counseling Location"
            />
          </div>
        </SectionReveal>
      </div>
    </div>
  </section>
);

export default ClinicInfoSection;
