import { Container } from "@/ui/layout/container";
import { LoadingState } from "@/ui/feedback/loading-state";

export default function Loading() {
  return (
    <Container className="site-viewport flex items-center justify-center py-10">
      <LoadingState
        hideLabel
        indicatorClassName="size-16 sm:size-20"
        className="min-h-0 border-0 bg-transparent p-0"
      />
    </Container>
  );
}
