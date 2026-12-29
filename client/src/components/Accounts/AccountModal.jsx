import React, { useEffect, useState } from 'react'
import Modal from '../Modal'
import { createUser, updateUser } from '../../api/users'

function AccountModal({
  isVisible,
  onClose,
  initialUser,
  onUserCreated,
  onUserUpdated,
}) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'BASIC',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isUpdating = Boolean(initialUser)

  // Populate form when updating
  useEffect(() => {
    if (isVisible) {
      setFormData({
        username: initialUser?.username || '',
        password: '',
        role: initialUser?.role || 'BASIC',
      })

      setError('')
    }
  }, [initialUser, isVisible])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError('')

    try {
      if (isUpdating) {
        // Password is optional when updating
        const updatedUser = await updateUser(initialUser.id, {
          username: formData.username,
          role: formData.role,
          ...(formData.password && {
            password: formData.password,
          }),
        })

        onUserUpdated(updatedUser)
      } else {
        const newUser = await createUser(formData)

        onUserCreated(newUser)
      }

      setFormData({
        username: '',
        password: '',
        role: 'BASIC',
      })

      onClose()
    } catch (error) {
      console.error(
        `Failed to ${isUpdating ? 'update' : 'create'} account:`,
        error
      )

      setError(
        error.message ||
          `Failed to ${isUpdating ? 'update' : 'create'} account.`
      )
    } finally {
      setLoading(false)
    }
  }

  console.log(initialUser)
  return (
    <Modal isVisible={isVisible} onClose={loading ? undefined : onClose}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">
            {isUpdating ? 'Update Account' : 'Add Account'}
          </h2>

          <p className="text-sm text-gray-500">
            {isUpdating
              ? 'Update staff account information and privileges.'
              : 'Create a new staff or administrator account.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="text-gray-500 hover:text-black text-2xl"
        >
          &times;
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-1">
            Username
          </label>

          <input
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter username"
            autoComplete="off"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
          />
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
            {isUpdating && (
              <span className="text-gray-400 font-normal">
                {' '}
                (Leave blank to keep current password)
              </span>
            )}
          </label>

          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={
              isUpdating ? 'Enter new password (optional)' : 'Enter password'
            }
            autoComplete="new-password"
            required={!isUpdating}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
          />
        </div>

        {/* Role */}
        <div>
          <label htmlFor="role" className="block text-sm font-medium mb-1">
            Account Role
          </label>

          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
          >
            <option value="BASIC">Staff (BASIC)</option>
            <option value="ADMIN">Administrator (ADMIN)</option>
          </select>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-800 disabled:opacity-50"
          >
            {loading
              ? isUpdating
                ? 'Updating...'
                : 'Creating...'
              : isUpdating
                ? 'Update Account'
                : 'Create Account'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AccountModal
