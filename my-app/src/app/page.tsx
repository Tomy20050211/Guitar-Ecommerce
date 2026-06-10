import { GuitarsList } from "../components/GuitarsList";


export default function Home() {
  return (
    <div className="min-h-screen w-full bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-6xl mx-auto flex flex-col py-16 px-6 bg-white dark:bg-black min-h-screen">
        <GuitarsList />
      </main>
    </div>
  );
}