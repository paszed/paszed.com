import { Container } from "@/ui/layout/container";
import { LoadingState } from "@/ui/feedback/loading-state";

export default function Loading() {
  return (
    <Container className="site-viewport items-center justify-center py-10">
      <LoadingState className="min-h-0 border-0 bg-transparent" />
    </Container>
  );
}
