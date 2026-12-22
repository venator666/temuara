import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Event | Temuara",
};

export default function EventsPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-2 px-6">
      <h1 className="text-2xl font-semibold">Event</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Halaman daftar event akan diisi pada issue berikutnya.
      </p>
    </main>
  );
}
