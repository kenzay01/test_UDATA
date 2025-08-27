export default function ModalConfirmDelete({
  onDelete,
  onClose,
}: {
  onDelete: () => void;
  onClose: () => void;
}) {
  const handleDelete = () => {
    onDelete();
  };

  return (
    <div>
      <p>Are you sure you want to delete this task?</p>
      <button onClick={handleDelete}>Yes</button>
      <button onClick={onClose}>No</button>
    </div>
  );
}
