export const focusSection = (id) => {
  const section = document.getElementById(id);
  if (!section) return;
  const heading = section.querySelector('h1, h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  section.scrollIntoView({ block: 'start' });
};

export const isPlainNavigation = (event) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
