type SectionHeadingProps = {
  number: string;
  label: string;
  id: string;
  children: React.ReactNode;
};

export default function SectionHeading({
  number,
  label,
  id,
  children,
}: SectionHeadingProps) {
  return (
    <>
      <p className="font-mono text-xs tracking-wider text-muted uppercase">
        <span className="text-accent">{number}</span> · {label}
      </p>
      <h2
        id={id}
        className="mt-4 max-w-190 text-4xl leading-[1.05] tracking-[-0.03em] md:text-5xl"
      >
        {children}
      </h2>
    </>
  );
}
