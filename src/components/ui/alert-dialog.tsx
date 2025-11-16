import type { ReactNode } from "react";
import { useState } from "react";

interface AlertDialogProps {
  trigger: ReactNode;
  title: string;
  description: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export function AlertDialog({
  trigger,
  title,
  description,
  onConfirm,
  onCancel,
}: AlertDialogProps) {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <div onClick={() => setOpen(true)} className="inline-block cursor-pointer">
        {trigger}
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-neutral-900 p-6 rounded-lg w-80 shadow-xl">

            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{description}</p>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => {
                  onCancel?.();
                  close();
                }}
                className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-neutral-800"
              >
                Cancelar
              </button>

              <button
                onClick={() => {
                  onConfirm?.();
                  close();
                }}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Confirmar
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
