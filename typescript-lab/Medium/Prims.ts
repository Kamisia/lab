interface Beam {
  readonly x: number;
  readonly y: number;
  readonly angle: number;
}

interface Prism extends Beam {
  readonly id: number;
}

interface Configuration {
  readonly start: Beam;
  readonly prisms: readonly Prism[];
}

function normalize(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

function findNextPrism(
  beam: Beam,
  prisms: readonly Prism[],
): Prism | undefined {
  let nearest: Prism | undefined;
  let shortestDistance = Infinity;

  for (const prism of prisms) {
    const dx = prism.x - beam.x;
    const dy = prism.y - beam.y;
    if (dx === 0 && dy === 0) continue;

    const direction = (Math.atan2(dy, dx) * 180) / Math.PI;

    const difference = normalize(direction - beam.angle + 180) - 180;

    if (Math.abs(difference) > 0.01) continue;

    const distance = Math.hypot(dx, dy);
    if (distance < shortestDistance) {
      nearest = prism;
      shortestDistance = distance;
    }
  }

  return nearest;
}

export function traceLaser({ start, prisms }: Configuration): number[] {
  return findSequence(start, prisms);
}

export function findSequence(start: Beam, prisms: readonly Prism[]): number[] {
  const hits: number[] = [];
  const seen = new Set<string>();
  let beam = start;

  while (true) {
    const next = findNextPrism(beam, prisms);
    if (next === undefined) return hits;

    const angle = normalize(beam.angle + next.angle);

    const state = `${next.id}:${angle}`;
    if (seen.has(state)) return hits;
    seen.add(state);

    hits.push(next.id);
    beam = { x: next.x, y: next.y, angle };
  }
}
