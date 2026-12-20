import Link from "next/link";
import { BrandWordmark } from "@/brand/brand-wordmark";
import { DocumentShellView, type DocumentShellProps } from "./document-shell-view";

export function DocumentShell(props: DocumentShellProps) {
  return (
    <DocumentShellView
      {...props}
      brand={<BrandWordmark href={props.homeHref} size="compact" />}
      LinkComponent={Link}
      copyright="Edvard Pasz"
    />
  );
}
