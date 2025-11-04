import Link from "next/link";

export default function BeritaPage() {
  const beritaList = [
    { id: 1, judul: "Teknologi AI Meningkat Pesat", deskripsi: "AI kini mampu membuat konten otomatis." },
    { id: 2, judul: "Ekonomi Digital Indonesia", deskripsi: "Pertumbuhan e-commerce terus meningkat." },
  ];

  return (
    <div className="p-6 text-black">
      <h1 className="text-2xl font-semibold mb-4">Daftar Berita</h1>
      <ul className="space-y-3">
        {beritaList.map((b) => (
          <li key={b.id} className="border rounded-lg p-4 hover:bg-gray-100">
            <h2 className="text-xl font-bold">{b.judul}</h2>
            <p>{b.deskripsi}</p>
            <Link href={`/berita/${b.id}`} className="text-blue-600 underline">
              Baca selengkapnya →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
