 export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-yellow-400 text-black">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold">Welcome to Shoaib’s Project</h1>
        <p className="text-lg">Specialist in Artificial Intelligence</p>
      </header>

      {/* Content */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 w-10/12 max-w-4xl">
        <div className="p-6 rounded-xl shadow-xl bg-yellow-200">
          <h2 className="text-2xl font-semibold mb-2">About</h2>
          <p>This homepage is built with Next.js 15 & Tailwind CSS.</p>
        </div>
        <div className="p-6 rounded-xl shadow-xl bg-yellow-200">
          <h2 className="text-2xl font-semibold mb-2">Features</h2>
          <ul className="list-disc list-inside">
            <li>Clean Yellow Theme</li>
            <li>Responsive Layout</li>
            <li>No Extra Packages</li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 text-sm opacity-80">
        © {new Date().getFullYear()} Shoaib Hassan. All rights reserved.
      </footer>
    </main>
  );
}
