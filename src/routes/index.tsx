import { createFileRoute } from "@tanstack/react-router";
import { BagProvider } from "@/components/site/bag";
import { HomePage } from "@/components/site/home";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <BagProvider>
      <HomePage />
    </BagProvider>
  );
}
