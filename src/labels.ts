/** Names for screen readers. They are not part of the visible text, so they are not in content.json. */
export const labels = {
  nav: 'Folds',
  flap: 'Make the crane flap',
  crane: 'A paper crane, white on the outside and red under one wing. It turns to follow the pointer.',
  kite: 'The crane, unfolded once',
  turnOver: (name: string) => `Turn over ${name}`,
  turnBack: (name: string) => `Turn ${name} back`,
  toDark: 'Switch to dark mode',
  toLight: 'Switch to light mode',
};
