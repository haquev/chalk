export function ReadyStep({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 max-w-lg mx-auto text-center h-full">
      <h2 className="text-3xl font-bold mb-4 text-neutral-100">You're ready to teach</h2>
      <p className="text-neutral-500 mb-8">Chalk has set up your scenes for your class. Switch between them anytime — audio adjusts automatically.</p>
      <button onClick={onComplete} className="bg-indigo-500 text-white px-8 py-3 rounded-lg hover:bg-indigo-600">Open my teaching console</button>
    </div>
  );
}
