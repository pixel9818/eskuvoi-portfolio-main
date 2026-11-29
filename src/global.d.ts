interface Window {
  dataLayer: any[];
  gtag: (...args: any[]) => void;
}

declare var dataLayer: any[];
declare function gtag(...args: any[]): void;
