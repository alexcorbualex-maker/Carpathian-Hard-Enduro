import { createFileRoute } from "@tanstack/react-router";
import { EventSite } from "@/components/event-site";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <EventSite />;
}
