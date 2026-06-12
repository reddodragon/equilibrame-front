import type { PropsWithChildren } from "react";

export function AuthTemplate({ children }: PropsWithChildren) {
  return <div className="flex w-full justify-center">{children}</div>;
}
