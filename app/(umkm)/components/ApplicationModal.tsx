export default function ApplicationModal({
  id,
  close,
}: {
  id: number;
  close: () => void;
}) {
  return (
    <div
      className="w-200 h-200 bg-white fixed inset-0 z-999"
      onClick={() => close()}
    ></div>
  );
}
