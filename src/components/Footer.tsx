const Footer = () => (
  <footer className="py-12 relative" style={{ background: "var(--gradient-deep)" }}>
    <div className="container mx-auto px-4 md:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-heading text-xl font-bold text-primary-foreground mb-1">
            Sattva
          </h3>
          <p className="text-primary-foreground/50 text-sm max-w-xs">
            Confidential counseling for individuals, couples, and children in Kondapur, Hyderabad.
          </p>
        </div>
        <div className="flex flex-col items-center md:items-end gap-2">
          <a href="tel:+918885253092" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">
            +91 88852 53092
          </a>
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} Sattva Counseling and Remedials. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
