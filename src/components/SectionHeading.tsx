type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  id?: string;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

/** eyebrow → bold headline → short paragraph: the shared section rhythm. */
export function SectionHeading({ eyebrow, title, id, intro, align = "center", as = "h2", className = "" }: Props) {
  const H = as;
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-[780px] ${className}`} data-reveal>
      {eyebrow && <p className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>}
      <H id={id} className={`${as === "h1" ? "h1" : "h2"} ${eyebrow ? "mt-4" : ""}`}>
        {title}
      </H>
      {intro && <div className={`lead mt-5 ${center ? "mx-auto" : ""} max-w-[660px]`}>{intro}</div>}
    </div>
  );
}
