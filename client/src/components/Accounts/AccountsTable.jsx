import React, { useState } from 'react'
import AccountModal from './AccountModal'

function AccountsTable({ users, onUserCreated, onUserUpdated }) {
  const [showModal, setShowModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const handleAdd = () => {
    setSelectedUser(null)
    setShowModal(true)
  }

  const handleUpdate = (user) => {
    setSelectedUser(user)
    setShowModal(true)
  }

  const handleClose = () => {
    setShowModal(false)
    setSelectedUser(null)
  }

  return (
    <div className="space-y-5 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Accounts</h1>
          <p className="text-sm text-gray-500">
            Manage staff accounts and administrative privileges.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-gray-800 transition"
        >
          + Add Account
        </button>
      </div>

      {/* Accounts Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-4">Username</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user.id}
                  className="border-t border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-6 py-4 font-medium">{user.username}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${
                        user.role === 'ADMIN'
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`font-medium ${
                        user.isActive ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleUpdate(user)}
                        className="text-blue-600 hover:underline"
                      >
                        Update
                      </button>

                      <button
                        type="button"
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="px-6 py-10 text-center text-gray-500"
                >
                  No accounts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Account Count */}
      <p className="text-sm text-gray-500">Total accounts: {users.length}</p>

      {/* Account Modal */}
      <AccountModal
        isVisible={showModal}
        onClose={handleClose}
        initialUser={selectedUser}
        onUserCreated={onUserCreated}
        onUserUpdated={onUserUpdated}
      />
    </div>
  )
}

export default AccountsTable
