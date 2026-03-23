export function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 max-w-lg mx-auto text-center h-full">
      <h1 className="text-3xl font-bold mb-4 text-neutral-100">Welcome to Chalk</h1>
      <p className="text-neutral-500 mb-8">We'll set up everything you need for a great live class. Takes about 2 minutes.</p>
      <button onClick={onNext} className="bg-indigo-500 text-white px-8 py-3 rounded-lg hover:bg-indigo-600 transition-colors">Let's go</button>
    </div>
  );
}
