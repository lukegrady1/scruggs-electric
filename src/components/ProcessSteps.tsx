import { delay } from "@/lib/reveal";
import { QuoteButton } from "./Button";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { title: "Reach Out", text: "Call or send the form and tell us about your electrical issue or project." },
  { title: "Get Your Free Quote", text: "We give you a clear, no-obligation estimate before any work begins." },
  { title: "We Get to Work", text: "Our licensed electricians arrive on time and do the job safely and cleanly." },
  { title: "Job Complete", text: "We walk you through the work, backed by a 1-year labor warranty." },
];

/* Dark "How it works" band with four white step cards. */
export function ProcessSteps() {
  return (
    <section className="section on-dark relative overflow-hidden">
      <div aria-hidden className="absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgb(212_42_30/0.35),transparent_70%)]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="How It Works"
          title="Simple, honest and hassle-free."
          intro={<p>Getting your electrical problem solved should be easy. Here&rsquo;s what to expect when you call Scruggs.</p>}
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card p-7 text-center" data-reveal style={delay(i)}>
              <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-cream text-2xl font-extrabold text-maroon">{i + 1}</span>
              <h3 className="h3">{s.title}</h3>
              <p className="mt-2 text-[15px]">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center" data-reveal>
          <QuoteButton label="Start With a Free Quote" size="lg" />
        </div>
      </div>
    </section>
  );
}
