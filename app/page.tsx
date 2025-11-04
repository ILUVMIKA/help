export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome</h1>
      <p className="text-gray-600 mb-8">Pilih menu di bawah ini:</p>
      <div className="flex gap-4">
        <a href="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Dashboard</a>
        <a href="/berita" className="px-4 py-2 bg-green-600 text-white rounded-lg">Berita</a>
        <a href="/profil" className="px-4 py-2 bg-purple-600 text-white rounded-lg">Profil</a>
      </div>
    </main>
  );
}
