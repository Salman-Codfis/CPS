import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 text-sm">
      <Container className="py-8 text-center">
        © {new Date().getFullYear()} Codfis Prime Solutions. All rights reserved.
      </Container>
    </footer>
  );
}
