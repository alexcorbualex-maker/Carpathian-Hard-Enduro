import { createFileRoute } from "@tanstack/react-router";
import { RegisteredRidersPage } from "@/components/registered-riders-page";

export const Route = createFileRoute("/inscrisi")({
  head: () => ({
    meta: [
      { title: "Candidați înscriși | Carpathian Hard Enduro 2027" },
      {
        name: "description",
        content: "Lista piloților înscriși la Carpathian Hard Enduro 2027.",
      },
    ],
  }),
  component: RegisteredRidersPage,
});
