export function MacDriverStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-start justify-center p-8 max-w-lg mx-auto h-full">
      <h2 className="text-2xl font-bold mb-6 text-neutral-100">Audio driver setup</h2>
      <p className="text-neutral-500 mb-6 text-sm">Chalk requires a virtual audio device. Please follow the system prompts to install BlackHole, and approve the extension if requested by macOS.</p>
      <button onClick={onNext} className="bg-indigo-500 text-white px-8 py-3 rounded-lg hover:bg-indigo-600 transition-colors">I've approved it</button>
    </div>
  );
}
