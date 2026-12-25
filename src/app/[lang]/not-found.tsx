import Button from "@/components/ui/Button";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";
import { localizedPath } from "@/lib/i18n";
import { routes, sectionHref, sections } from "@/lib/routes";

export default async function NotFound() {
  const { cta, lang, notFoundCopy } = await getDictionary();

  return (
    <main className="flex min-h-[80dvh] items-center justify-center bg-white px-6 pb-20 pt-32 md:pt-40">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
        <p
          aria-hidden
          className="font-display text-8xl leading-none text-taupe md:text-9xl"
        >
          404
        </p>

        <Eyebrow>{notFoundCopy.eyebrow}</Eyebrow>

        <Heading as="h1" size="lg">
          {notFoundCopy.title}
        </Heading>

        <Text>{notFoundCopy.description}</Text>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Button href={localizedPath(lang, routes.home)}>
            {cta.backHome}
          </Button>
          <Button
            href={sectionHref(lang, sections.habitaciones)}
            variant="outline"
          >
            {cta.viewRooms}
          </Button>
        </div>
      </div>
    </main>
  );
}
