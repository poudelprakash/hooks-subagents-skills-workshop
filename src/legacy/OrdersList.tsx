// A second barrel-importing file. The auditor in Lab 2 should find this.
import { Button } from "@/components";

export function OrdersList() {
  return (
    <ul>
      <li>
        Order #42 <Button>Refund</Button>
      </li>
    </ul>
  );
}
