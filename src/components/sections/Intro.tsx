import GrowingLine from "@/components/ui/GrowingLine";
import Reveal from "@/components/ui/Reveal";
import { Heading, Text } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";

/** Presentación breve entre la portada y las habitaciones. */
export default async function Intro() {
  const { intro } = await getDictionary();

  return (
    <section className="page-gutter bg-white py-9 md:pt-[4.25rem] md:pb-[5.5rem]">
      <Reveal className="flex flex-col items-center text-center">
        {/* La línea mide lo mismo que el título */}
        <div className="flex flex-col">
          <Heading className="text-[min(1.5rem,5.7vw)] leading-none">
            {intro.title}
          </Heading>
          <GrowingLine from="center" className="mt-3 flex-none md:mt-3.5" />
        </div>
        <Text className="mt-5 max-w-[47rem] md:mt-[2.3rem]">
          {intro.description}
        </Text>
      </Reveal>
    </section>
  );
}
