export default function SemesterSelector({ onSelect }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <button onClick={() => onSelect(3)}>
        Semester 3
      </button>
    </div>
  );
}
