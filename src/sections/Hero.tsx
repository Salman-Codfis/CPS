import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-brand-700 to-brand-900 text-white py-20">
      <Container className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">Codfis Prime Solutions</h1>
        <p className="text-lg md:text-xl mt-4 max-w-2xl mx-auto">
          We deliver the best-fit, pre‑screened IT talent exactly when you need them.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="#contact"><Button>Request Talent</Button></a>
          <a href="#services"><Button variant="outline">Explore Services</Button></a>
        </div>
      </Container>
    </section>
  );
}
