import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-800">
        ERP Management System
      </h1>

      <p className="text-gray-600 text-center max-w-md">
        A unified platform for Students, Parents, Faculty and Principals
      </p>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Login
        </Link>

        <Link
          href="/register"
          className="px-6 py-2 rounded bg-green-600 text-white hover:bg-green-700"
        >
          Register
        </Link>
      </div>
    </main>
  );
}
