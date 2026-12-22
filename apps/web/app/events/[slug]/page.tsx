type EventDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { slug } = await params;

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-2 px-6">
      <h1 className="text-2xl font-semibold">Detail Event</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Placeholder detail event untuk slug {slug}. Konten akan diisi pada issue
        berikutnya.
      </p>
    </main>
  );
}
