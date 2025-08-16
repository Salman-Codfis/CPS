import Container from "@/components/ui/Container";
import SectionHeader from "@/components/common/SectionHeader";

export default function About() {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <Container>
        <SectionHeader title="About Codfis Prime Solutions" />
        <p className="max-w-3xl mx-auto text-lg text-center text-gray-700">
          We believe the right people make all the difference. Our mission is to connect IT companies
          with capable professionals from the market, focusing on speed, reliability, and fit.
        </p>
      </Container>
    </section>
  );
}
