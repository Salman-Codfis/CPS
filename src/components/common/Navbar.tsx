import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import logoUrl from "../../assets/Codfis_horizon_Logo.png";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#talent", label: "Talent" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <Container className="flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <img src={logoUrl} alt="Codfis Prime" className="h-20 w-48 object-contain" />
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-brand-700">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact">
            <Button size="sm">Request Talent</Button>
          </a>
        </div>
      </Container>
    </header>
  );
}
