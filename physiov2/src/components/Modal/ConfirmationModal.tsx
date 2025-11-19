export interface ConfirmationModalProps {
  isOpen: Boolean;
  index: number;
  onChoose: (choice: Boolean, id: number) => void;
}

export const ConfirmationModal = ({
  isOpen,
  index,
  onChoose,
}: ConfirmationModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="bg-gray fixed inset-0 z-50 flex items-center justify-center bg-black-500 bg-opacity-20 transition-opacity">
      <div className="bg-gray-900 fixed inset-0 bg-opacity-50"></div>
      <div className="z-10 mx-auto w-11/12 max-w-sm overflow-hidden rounded-lg bg-white shadow-lg">
        <div className="p-6">
          <h2 className="mb-4 text-xl font-bold">Confirmation</h2>
          <p className="mb-6">Do you want to delete this item?</p>
          <div className="flex justify-end space-x-4">
            <button
              onClick={() => onChoose(false, index)}
              className="bg-gray-300 text-gray-800 rounded px-4 py-2 hover:bg-gray-400"
            >
              No
            </button>
            <button
              onClick={() => onChoose(true, index)}
              className="hover:bg-red-600 rounded bg-red-500 px-4 py-2 text-white"
            >
              Yes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
