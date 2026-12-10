type PaintedWordProps = {
  children: React.ReactNode;
};

export default function PaintedWord({ children }: PaintedWordProps) {
  return <span className="painted-word">{children}</span>;
}
