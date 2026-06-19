import type { Metadata } from "next";
import { ProjectsClient } from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description: "Real results from LedgerPro's bookkeeping, tax, and advisory work. See how we've helped businesses save money and grow.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
