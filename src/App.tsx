// The planted barrel import. Lab 1's hook will reject any attempt to extend it.
import { Button, Card } from "@/components";

export function App() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 32 }}>
      <h1>Workshop · Hooks · Subagents · Skills</h1>
      <Card>
        <p>The app is intentionally trivial. The point is the import above.</p>
        <Button>I do nothing.</Button>
      </Card>
    </main>
  );
}
