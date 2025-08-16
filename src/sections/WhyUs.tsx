import Container from "@/components/ui/Container";
import SectionHeader from "@/components/common/SectionHeader";

const points = [
  "Rapid access to highly qualified candidates",
  "Pre‑vetted professionals aligned with your needs",
  "Transparent engagement models",
  "Smooth, fast onboarding"
];

export default function WhyUs() {
  return (
    <section id="why" className="py-16 bg-gray-50">
      <Container>
        <SectionHeader title="Why Codfis Prime?" />
        <ul className="grid md:grid-cols-2 gap-4 text-lg max-w-4xl mx-auto">
          {points.map((p) => (<li key={p}>• {p}</li>))}
        </ul>
      </Container>
    </section>
  );
}
