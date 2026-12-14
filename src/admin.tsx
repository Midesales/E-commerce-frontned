export function AdminHomepage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8FC] px-5 text-[#17172B]">
      <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-extrabold">Admin dashboard</h1>
        <p className="mt-2 text-sm text-gray-500">
          The admin homepage will be designed here.
        </p>
        <a
          href="/logout"
          className="mt-6 inline-flex rounded-lg bg-[#6424C8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4B159F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6424C8]"
        >
          Log out
        </a>
      </section>
    </main>
  );
}