import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Giới thiệu
      </h1>
      <p className="mt-2">
        Mình là sinh viên Vật lý yêu thích web.
      </p>
      <Image
        src="/NgocTuandz.jpg"
        alt="Ảnh đại diện"
        width={120}
        height={120}
        className="mt-6 dark:invert"
      />
    </main>
  );
}