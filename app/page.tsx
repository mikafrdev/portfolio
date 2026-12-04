import MotionHero from "@/components/motion-hero";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col pt-10 px-5 bg-white dark:bg-black sm:items-start">
          <MotionHero />
      </main>
    </div>
  );
}
