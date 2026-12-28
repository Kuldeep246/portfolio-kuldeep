/** Text that is not visible on the page, so it is not in content.json: names for screen readers and the email subject. */
export const labels = {
  nav: 'Folds',
  flap: 'Make the crane flap',
  crane: 'A paper crane, white on the outside and red under one wing. It turns to follow the pointer.',
  kite: 'The crane, unfolded once',
  turnOver: (name: string) => `Turn over ${name}`,
  turnBack: (name: string) => `Turn ${name} back`,
  toDark: 'Switch to dark mode',
  toLight: 'Switch to light mode',
  mailSubject: (from: string) => `A letter from ${from || 'your portfolio'}`,
};
