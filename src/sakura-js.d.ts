declare module "sakura-js" {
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

  export default class Sakura {
    settings: SakuraOptions;
    constructor(selector: string, options?: SakuraOptions);
    start(): void;
    stop(graceful?: boolean): void;
  }
}
