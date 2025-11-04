interface Props {
  params: { id: string };
}

export default function DetailBeritaPage({ params }: Props) {
  return (
    <div className="text-black">
      <h1 className="text-2xl font-semibold mb-4">Detail Berita #{params.id}</h1>
      <p>Ini adalah halaman detail untuk berita dengan ID {params.id}.</p>
    </div>
  );
}
