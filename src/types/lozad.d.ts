declare module 'lozad' {
  interface LozadConfig {
    rootMargin?: string;
    threshold?: number;
    loaded?: (el: HTMLElement) => void;
  }
  interface LozadObserver {
    observe(): void;
  }
  export default function lozad(selector: string | string[], config?: LozadConfig): LozadObserver;
}
