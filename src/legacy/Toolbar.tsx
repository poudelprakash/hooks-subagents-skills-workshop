// A third barrel-importing file. Together with App.tsx and OrdersList.tsx,
// the auditor in Lab 2 should report four offending rows total.
import { Card } from "@/components";

export function Toolbar() {
  return (
    <Card>
      <span>Toolbar</span>
    </Card>
  );
}
