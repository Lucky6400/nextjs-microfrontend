import dynamic from "next/dynamic";
import type { ComponentType } from "react";

type RemoteModule<P> = { default: ComponentType<P> };

export function createRemoteComponent<P extends object = Record<string, never>>(
  loader: () => Promise<RemoteModule<P>>
): ComponentType<P> {
  return dynamic(loader, { ssr: false }) as ComponentType<P>;
}
