import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">AIUB Transport Pass System</h1>
        <p>Welcome to the AIUB Transport Pass Application.</p>
        <Link
          href="/transport"
          className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Apply for Transport Pass
        </Link>
      </div>
    </main>
  );
}
