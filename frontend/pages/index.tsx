import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Quiz Builder</h1>
        <p className="text-gray-600 mb-8">Create and manage your custom quizzes</p>
        <div className="space-y-4">
          <Link
            href="/create"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            Create New Quiz
          </Link>
          <Link
            href="/quizzes"
            className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            View All Quizzes
          </Link>
        </div>
      </div>
    </div>
  );
}
