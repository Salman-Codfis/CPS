import Container from "@/components/ui/Container";
import { Card, CardBody } from "@/components/ui/Card";
import SectionHeader from "@/components/common/SectionHeader";

const steps = [
  { title: "Step 1", text: "You describe your need" },
  { title: "Step 2", text: "We handpick candidates" },
  { title: "Step 3", text: "You interview and select" },
  { title: "Step 4", text: "We support onboarding" },
];

export default function Process() {
  return (
    <section id="process" className="py-16 bg-white">
      <Container>
        <SectionHeader title="How It Works" />
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s) => (
            <Card key={s.title}>
              <CardBody className="text-center">
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.text}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
