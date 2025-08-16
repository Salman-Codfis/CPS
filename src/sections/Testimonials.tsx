import Container from "@/components/ui/Container";
import { Card, CardBody } from "@/components/ui/Card";
import SectionHeader from "@/components/common/SectionHeader";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-white">
      <Container>
        <SectionHeader title="What Our Clients Say" />
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i}>
              <CardBody className="text-lg italic">{t}</CardBody>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
