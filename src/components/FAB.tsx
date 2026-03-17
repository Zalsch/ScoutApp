'use client';

interface FABProps {
  onClick: () => void;
}

export default function FAB({ onClick }: FABProps) {
  return (
    <button
      aria-label="Yeni Mac Ekle"
      onClick={onClick}
      className="fixed bottom-8 right-8 w-16 h-16 bg-alliance-blue hover:bg-blue-500 text-white rounded-full flex items-center justify-center fab-shadow transition-transform active:scale-95 z-50"
    >
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
      </svg>
    </button>
  );
}
