export function zigzagGrid(flip: boolean) {
  return `grid items-center gap-8 lg:gap-16 ${
    flip
      ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
      : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
  }`;
}
