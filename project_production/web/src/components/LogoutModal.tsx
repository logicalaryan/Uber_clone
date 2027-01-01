"use client";

interface LogoutModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function LogoutModal({
  isOpen,
  onCancel,
  onConfirm,
}: LogoutModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-dialog-title"
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2
          id="logout-dialog-title"
          className="text-2xl font-bold text-neutral-950"
        >
          Log out?
        </h2>
        <p className="mt-2 text-sm text-neutral-600">
          Are you sure you want to sign out? You will need to log in again to
          book a ride.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-lg border border-neutral-950 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
