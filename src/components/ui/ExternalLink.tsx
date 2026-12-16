import type { ComponentPropsWithoutRef } from "react";

/** Link que abre em nova aba, com os atributos de segurança necessários. */
export function ExternalLink(props: ComponentPropsWithoutRef<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
