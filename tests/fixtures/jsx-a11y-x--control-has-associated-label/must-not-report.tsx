export default function Action({ onSelect }: { onSelect: () => void }) {
  return (
    <button type="button" onClick={onSelect}>
      Save
    </button>
  );
}
