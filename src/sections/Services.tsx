import Container from "@/components/ui/Container";
import { Card, CardBody } from "@/components/ui/Card";
import SectionHeader from "@/components/common/SectionHeader";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="py-16 bg-white">
      <Container>
        <SectionHeader
          title="Our Services"
          subtitle="Clear options. Easy engagement. Real results."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <Card key={s.title}>
              <CardBody>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
