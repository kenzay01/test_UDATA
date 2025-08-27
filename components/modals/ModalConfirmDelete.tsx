import styles from "./ModalConfirmDelete.module.css";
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
    <div className={styles.modal}>
      <p className={styles.message}>
        Are you sure you want to delete this task?
      </p>
      <div className={styles.buttons}>
        <button onClick={handleDelete} className={styles.confirm}>
          Yes
        </button>
        <button onClick={onClose} className={styles.cancel}>
          No
        </button>
      </div>
    </div>
  );
}
