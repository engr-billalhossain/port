import { eyebrowStyles } from "@/lib/styles";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  index?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  index,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className={eyebrowStyles}>
          {index ? <span className="text-muted-foreground">{index}</span> : null}
          <span aria-hidden="true" className="h-px w-8 bg-brand/50" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={
          eyebrow
            ? "mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl"
            : "text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl"
        }
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-pretty text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
