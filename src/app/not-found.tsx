import type { Metadata } from "next";
import { Button, QuoteButton } from "@/components/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x mx-auto max-w-[760px] text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="h1 mt-5">
          Looks like this page <em>tripped a breaker.</em>
        </h1>
        <p className="lead mx-auto mt-6 max-w-[520px]">The page you&rsquo;re looking for has moved or doesn&rsquo;t exist.</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="secondary">
            Back to home
          </Button>
          <QuoteButton />
        </div>
      </div>
    </section>
  );
}
