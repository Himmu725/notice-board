// import Image from "next/image";
// import { Geist, Geist_Mono } from "next/font/google";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export default function Home() {
//   return (
//     <div
//       className={`${geistSans.className} ${geistMono.className} flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}
//     >
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the index.js file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs/pages/getting-started?utm_source=create-next-app&utm_medium=default-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }




import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export async function getServerSideProps() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/notices`);
  const notices = await res.json();
  return { props: { notices } };
}

const CATEGORY_COLORS = {
  Exam: 'bg-blue-100 text-blue-700',
  Event: 'bg-green-100 text-green-700',
  General: 'bg-gray-100 text-gray-600',
};

export default function Home({ notices }) {
  const router = useRouter();
  const [confirmId, setConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await fetch(`/api/notices/${confirmId}`, { method: 'DELETE' });
    setConfirmId(null);
    setDeleting(false);
    router.replace(router.asPath);
  };

  return (
    <>
      <Head>
        <title>Notice Board — Reno Platforms</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">📋 Notice Board</h1>
              <p className="text-xs text-gray-500">Reno Platforms</p>
            </div>
            <button
              onClick={() => router.push('/notice/new')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              + Add Notice
            </button>
          </div>
        </header>

        {/* Notice Grid */}
        <main className="max-w-5xl mx-auto px-4 py-8">
          {notices.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              <p className="text-4xl mb-3">🗒️</p>
              <p className="text-lg font-medium">No notices yet.</p>
              <p className="text-sm mt-1">Click "Add Notice" to post the first one.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  className={`bg-white rounded-xl shadow-sm border flex flex-col justify-between p-5 transition hover:shadow-md ${
                    notice.priority === 'Urgent' ? 'border-red-300' : 'border-gray-200'
                  }`}
                >
                  {/* Top badges */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[notice.category]}`}>
                      {notice.category}
                    </span>
                    {notice.priority === 'Urgent' && (
                      <span className="text-xs font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                        🔴 Urgent
                      </span>
                    )}
                  </div>

                  {/* Image */}
                  {notice.imageUrl && (
                    <img
                      src={notice.imageUrl}
                      alt={notice.title}
                      className="w-full h-36 object-cover rounded-lg mb-3"
                    />
                  )}

                  {/* Content */}
                  <div className="flex-1">
                    <h2 className="text-base font-semibold text-gray-900 mb-1 line-clamp-2">
                      {notice.title}
                    </h2>
                    <p className="text-sm text-gray-500 line-clamp-3">{notice.body}</p>
                  </div>

                  {/* Date */}
                  <p className="text-xs text-gray-400 mt-3">
                    📅 {new Date(notice.publishDate).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => router.push(`/notice/${notice.id}`)}
                      className="flex-1 text-sm text-indigo-600 border border-indigo-200 hover:bg-indigo-50 rounded-lg py-1.5 transition"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => setConfirmId(notice.id)}
                      className="flex-1 text-sm text-red-500 border border-red-200 hover:bg-red-50 rounded-lg py-1.5 transition"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Delete Confirmation Modal */}
      {confirmId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Notice?</h3>
            <p className="text-sm text-gray-500 mb-6">
              This action cannot be undone. The notice will be permanently removed.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmId(null)}
                className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 text-sm hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-medium transition disabled:opacity-60"
              >
                {deleting ? 'Deleting…' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}