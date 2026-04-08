import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col justify-items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-5xl font-bold text-center sm:text-left">
          Interviewer Assistant!
        </h1>
        <div className="flex flex-col mt-6 text-2xl text-center sm:text-left w-full">
          <p className="flex-1 mt-3 text-2xl p-4 bg-blue-400 rounded-2xl hover:bg-blue-500">
            Begin Interview
          </p>
          <p className="flex-1 mt-3 text-2xl p-4 bg-blue-400 rounded-2xl hover:bg-blue-500">
            <a href="/questions">
              Create and Review Questions
            </a>
          </p>
          <p className="flex-1 mt-3 text-2xl p-4 bg-blue-400 rounded-2xl hover:bg-blue-500">
            <a href="/records">
              Review Interview Records
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
