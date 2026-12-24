import { createFileRoute } from "@tanstack/react-router";
import { getConnectAssistantMarkdown } from "@/components/landing-page/connectAssistantPage";
import { getMemoCardMarkdown } from "@/components/landing-page/memocardPage";
import { translatedPages } from "@/shared/landingPaths";

export const Route = createFileRoute("/{$}.md")({
  server: {
    handlers: {
      GET: ({ params }) => {
        const match = translatedPages.find(
          ({ markdownPath }) => markdownPath === `/${params._splat}.md`,
        );
        if (!match) {
          return new Response("Not found", { status: 404 });
        }

        const markdown =
          match.page === "home"
            ? getMemoCardMarkdown(match.language)
            : getConnectAssistantMarkdown(match.language, match.page);
        return new Response(markdown, {
          headers: { "Content-Type": "text/markdown; charset=utf-8" },
        });
      },
    },
  },
});
