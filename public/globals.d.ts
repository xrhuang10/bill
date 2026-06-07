import type * as ReactNS from 'react';
import type * as ReactDOMNS from 'react-dom/client';

declare global {
  namespace React {
    type FC<P = {}> = ReactNS.FC<P>;
    type ReactNode = ReactNS.ReactNode;
    type CSSProperties = ReactNS.CSSProperties;
    type SVGProps<T extends SVGElement = SVGElement> = ReactNS.SVGProps<T>;
    type ChangeEvent<T = Element> = ReactNS.ChangeEvent<T>;
  }

  const React: typeof ReactNS;
  const ReactDOM: typeof ReactDOMNS;

  function useTweaks<T extends Record<string, unknown>>(
    defaults: T
  ): [T, (keyOrEdits: keyof T | Partial<T>, val?: unknown) => void];

  const TweaksPanel: React.FC<{ title?: string; children?: React.ReactNode }>;
  const TweakSection: React.FC<{ label: string; children?: React.ReactNode }>;
  const TweakRadio: React.FC<{
    label: string;
    value: string;
    options: string[];
    onChange: (v: string) => void;
  }>;
  const TweakColor: React.FC<{
    label: string;
    value: string[];
    options: string[][];
    onChange: (v: string[]) => void;
  }>;
}

export {};
