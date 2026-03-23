export function ScreenStep({ onAnswer }: { onAnswer: (has: boolean) => void }) {
  return (
    <div className="flex flex-col items-start justify-center p-8 max-w-lg mx-auto h-full">
      <h2 className="text-2xl font-bold mb-2 text-neutral-100">Do you share your screen?</h2>
      <p className="text-neutral-500 text-sm mb-6">For demos, live coding, or showing a website</p>
      <div className="flex gap-4">
        <button onClick={() => onAnswer(true)} className="px-6 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-neutral-100 hover:border-neutral-500">Yes</button>
        <button onClick={() => onAnswer(false)} className="px-6 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-neutral-100 hover:border-neutral-500">No</button>
      </div>
    </div>
  );
}
