import Modal from '../components/Modal'

export default function LogoutModal({ isVisible, onClose, onConfirm }) {
  return (
    <Modal isVisible={isVisible} onClose={onClose}>
      <div
        className="p-1
      
      space-y-4"
      >
        <div>
          <h2 className="text-lg font-bold">Confirm Logout</h2>

          <p className="text-sm text-gray-500 mt-2">
            Are you sure you want to log out of your account?
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition-colors"
          >
            Yes, Logout
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  )
}
