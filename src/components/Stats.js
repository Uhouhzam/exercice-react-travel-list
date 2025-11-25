export default function Stats({ items }) {
  if (items.length === 0) {
    return (
      <footer className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </footer>
    );
  }
  const totalItems = items.length;
  const numPackedItems = items.filter((item) => item.packed).length;
  const percentage =
    totalItems === 0 ? 0 : Math.round((numPackedItems / totalItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You are ready to go 🥳"
          : `👜You have ${totalItems} items in your list, you already packed
        ${numPackedItems} (${percentage}%)`}
      </em>
    </footer>
  );
}
