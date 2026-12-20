import { Container } from "@/ui/layout/container";
import { PageLoadingState } from "@/ui/feedback/page-loading-state";

export default function Loading() {
  return (
    <Container className="site-viewport flex items-center justify-center py-8 sm:py-12">
      <PageLoadingState />
    </Container>
  );
}
