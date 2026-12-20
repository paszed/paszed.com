import Link from "next/link";
import { DocumentDirectoryView, type DocumentDirectoryProps } from "./document-directory-view";

export function DocumentDirectory(props: DocumentDirectoryProps) {
  return <DocumentDirectoryView {...props} LinkComponent={Link} />;
}
