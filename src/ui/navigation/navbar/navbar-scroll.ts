interface NavbarScrollState {
  position: number;
  anchor: number;
  direction: -1 | 0 | 1;
  hidden: boolean;
}

const TOP_THRESHOLD = 96;
const HIDE_DISTANCE = 24;
const SHOW_DISTANCE = 12;

export function createNavbarScrollState(position = 0): NavbarScrollState {
  const resolved = Math.max(0, position);

  return {
    position: resolved,
    anchor: resolved,
    direction: 0,
    hidden: false,
  };
}

export function updateNavbarScroll(
  state: NavbarScrollState,
  position: number,
): NavbarScrollState {
  const next = Math.max(0, position);

  if (next <= TOP_THRESHOLD) {
    return createNavbarScrollState(next);
  }

  if (next === state.position) return state;

  const direction = next > state.position ? 1 : -1;
  const anchor = direction === state.direction ? state.anchor : state.position;
  const distance = Math.abs(next - anchor);

  let hidden = state.hidden;

  if (direction === 1 && distance >= HIDE_DISTANCE) {
    hidden = true;
  } else if (direction === -1 && distance >= SHOW_DISTANCE) {
    hidden = false;
  }

  return { position: next, anchor, direction, hidden };
}
