const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Sattva Counseling and Remedials. All rights reserved.</p>
      <a href="tel:+918885253092" className="hover:text-primary transition-colors">
        +91 88852 53092
      </a>
    </div>
  </footer>
);

export default Footer;
