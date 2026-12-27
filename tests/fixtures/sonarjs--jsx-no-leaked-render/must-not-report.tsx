export default function Total({ items }: { items: string[] }) {
  return <div>{items.length && <span>{items.length}</span>}</div>;
}
