interface SakuraColor {
  gradientColorStart: string;
  gradientColorEnd: string;
  gradientColorDegree: number;
}

interface SakuraOptions {
  className?: string;
  fallSpeed?: number;
  maxSize?: number;
  minSize?: number;
  delay?: number;
  colors?: SakuraColor[];
  lifeTime?: number;
  position?: "auto" | "fixed" | "absolute";
  hideScrollbars?: boolean;
}

interface SakuraInstance {
  start(): void;
  stop(graceful?: boolean): void;
}

interface Window {
  Sakura: new (selector: string, options?: SakuraOptions) => SakuraInstance;
}
