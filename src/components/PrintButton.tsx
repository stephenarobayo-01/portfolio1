"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="bg-accent hover:bg-accent-yellow text-navy font-bold text-sm px-5 py-2 rounded-full transition-colors"
    >
      🖨️ Print / Save PDF
    </button>
  );
}
