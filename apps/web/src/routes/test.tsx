import { createFileRoute } from "@tanstack/react-router";
import { TestComponentWeb } from "@/components/ui/test-component";

export const Route = createFileRoute("/test")({
	component: TestComponent,
});

function TestComponent() {
	return (
		<div>
			Test 2
			<TestComponentWeb />
		</div>
	);
}
