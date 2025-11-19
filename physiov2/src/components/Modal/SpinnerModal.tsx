interface SpinnerModalProps {
  isOpen: Boolean;
}

export const SpinnerModal = ({ isOpen }: SpinnerModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="bg-gray fixed inset-0 z-50 flex items-center justify-center bg-black-500 bg-opacity-20 transition-opacity">
      <div className="bg-gray-900 fixed inset-0 bg-opacity-50"></div>
      <div className="flex items-center justify-center">
        <div className="h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
      </div>
    </div>
  );
};
