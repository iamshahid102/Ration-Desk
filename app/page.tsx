import Link from "next/link";
import { PageHeader } from "./ui";

const TASKS = [
  { href: "/families", name: "Families", line: "Register a family and see if it can get ration." },
  { href: "/stock", name: "Stock", line: "Add what arrives and see what is running low." },
  { href: "/distribution", name: "Distribution", line: "Give the monthly ration and get a slip." },
  { href: "/report", name: "Report", line: "See the month and download it as a CSV file." },
];

export default function Home() {
  return (
    <>
      <PageHeader title="Ration Desk" intro="Monthly ration for families who need it. Choose a job." />
      {/* One large link for each job (U23). */}
      <div className="task-grid">
        {TASKS.map((task) => (
          <Link key={task.href} href={task.href} className="task-link">
            <span className="task-name">{task.name}</span>
            {task.line}
          </Link>
        ))}
      </div>
    </>
  );
}
