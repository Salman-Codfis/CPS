import Container from "@/components/ui/Container";
import { Card, CardBody } from "@/components/ui/Card";
import SectionHeader from "@/components/common/SectionHeader";
import { talent } from "@/data/talent";

export default function Talent() {
  return (
    <section id="talent" className="py-16 bg-gray-50">
      <Container>
        <SectionHeader title="Featured Talent" />
        <div className="grid md:grid-cols-3 gap-6">
          {talent.map((c) => (
            <Card key={c.name} className="text-center">
              <CardBody>
                <div className="w-20 h-20 rounded-full bg-brand-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold">{c.name}</h3>
                <p className="text-brand-700 font-medium">{c.role}</p>
                <p className="mt-2 text-gray-600">{c.skills}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
