'use client';
export default function Print() {
  return (
    <button type="button" className="lg-print" onClick={() => print()}>
      Print this page
    </button>
  );
}
