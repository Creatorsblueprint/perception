import { Container } from "@/src/components/layout/Container";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Button } from "@/src/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center pt-32 pb-24 bg-midnight">
      <Container>
        <Eyebrow className="mb-5">404 / Page Not Found</Eyebrow>
        <h1 className="text-display text-ice max-w-3xl">
          The page you requested could not be located.
        </h1>
        <p className="mt-6 text-base sm:text-lg text-platinum max-w-xl leading-relaxed">
          Return to the primary briefing or initiate a confidential consultation
          with our advisory desk directly.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/">Return Home</Button>
          <Button href="/contact/" variant="secondary">
            Request a Private Consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}
