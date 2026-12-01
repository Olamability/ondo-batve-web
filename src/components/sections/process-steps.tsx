import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/patterns/section-heading";

type Step = { title: string; description: string };

type ProcessStepsProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  steps: Step[];
};

export function ProcessSteps({
  eyebrow,
  title,
  description,
  steps,
}: ProcessStepsProps) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-card border border-brand-600/15 bg-brand-50 p-6"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-heading font-bold text-white">
                {index + 1}
              </span>
              <h3 className="text-xl text-brand-800">{step.title}</h3>
              <p className="mt-2 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
