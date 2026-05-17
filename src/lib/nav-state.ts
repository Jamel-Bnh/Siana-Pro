export const mobileNavState = {
  hidden: false,
  listeners: new Set<(hidden: boolean) => void>(),
  setHidden(hidden: boolean) {
    this.hidden = hidden;
    this.listeners.forEach((listener) => listener(hidden));
  },
  subscribe(listener: (hidden: boolean) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  },
};
