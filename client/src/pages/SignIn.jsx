import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Bg from '../assets/menu/beans.jpg'
import logo from '../assets/logo/logo.png'
import SubmitIcon from '../assets/svg/arrow-right-02-stroke-rounded.jsx'
import Eye from '../assets/svg/user-stroke-rounded.jsx'
import EyeOff from '../assets/svg/view-off-slash-stroke-rounded.jsx'
import titleFormat from '../lib/titleFormat.jsx'
import { login } from '../api/auth.ts'
import { useAuth } from '../context/AuthContext.jsx'

function SignIn() {
  const { setUser } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [focusedInput, setFocusedInput] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [error, setError] = useState('')
  const [showError, setShowError] = useState(false)

  const usernameHasContent = username.length > 0 || focusedInput === 'username'

  const passwordHasContent = password.length > 0 || focusedInput === 'password'

  const isButtonEnabled = username.length > 0 && password.length > 0

  const handleInputChange = (setter) => (event) => {
    setter(event.target.value)
  }

  const dismissError = () => {
    if (showError) {
      setShowError(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')
    setShowError(false)

    try {
      const response = await login({ username, password })
      const { token, user } = response

      localStorage.setItem('token', token)
      localStorage.setItem('username', user.username)
      localStorage.setItem('role', user.role)

      setUser(user)
      navigate('/')
    } catch (error) {
      console.error('Login error:', error)

      setError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )

      setShowError(true)
    }
  }

  return (
    <>
      <title>{titleFormat('Sign In')}</title>

      <div className="flex h-screen bg-primary">
        <div className="w-[40%] hidden lg:block">
          <img src={Bg} alt="" className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-1 bg-primary-2 min-w-[320px] items-center justify-center relative">
          <div className="absolute top-0 left-0 w-[200px] h-[100px] overflow-hidden">
            <img
              src={logo}
              alt="logo"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="w-[400px] max-w-md bg-signUp-2 p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>

            <form onSubmit={handleSubmit}>
              {/* Username */}
              <div className="relative mb-4">
                <input
                  type="text"
                  id="username"
                  className={`w-full px-2 pt-4 pb-1 text-base rounded-sm transition-colors duration-200 outline-none focus:outline focus:outline-1 focus:-outline-offset-2 focus:outline-tertiary ${
                    showError
                      ? 'bg-red-100 hover:bg-red-200'
                      : 'bg-signUp-1 hover:bg-signUp-3 focus:bg-signUp-2'
                  }`}
                  required
                  value={username}
                  onChange={handleInputChange(setUsername)}
                  onFocus={() => setFocusedInput('username')}
                  onBlur={() => setFocusedInput('')}
                  onMouseEnter={dismissError}
                />

                <label
                  htmlFor="username"
                  className={`absolute top-3.5 left-3 text-2xs font-bold text-gray-500 transition-transform duration-300 transform ${
                    usernameHasContent ? '-translate-x-1 -translate-y-3' : ''
                  }`}
                >
                  USERNAME
                </label>
              </div>

              {/* Password */}
              <div
                className="relative mb-4"
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput('')}
              >
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  id="password"
                  className={`w-full px-2 pt-4 pb-1 text-base rounded-sm transition-colors duration-200 outline-none focus:outline focus:outline-1 focus:-outline-offset-2 focus:outline-tertiary ${
                    showError
                      ? 'bg-red-100 hover:bg-red-200'
                      : 'bg-signUp-1 hover:bg-signUp-3 focus:bg-signUp-2'
                  }`}
                  required
                  value={password}
                  onChange={handleInputChange(setPassword)}
                  onMouseEnter={dismissError}
                />

                <label
                  htmlFor="password"
                  className={`absolute top-3.5 left-3 text-2xs font-bold text-gray-500 transition-transform duration-300 transform ${
                    passwordHasContent ? '-translate-x-1 -translate-y-3' : ''
                  }`}
                >
                  PASSWORD
                </label>

                {passwordHasContent && (
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setPasswordVisible((prev) => !prev)}
                    aria-label={
                      passwordVisible ? 'Hide password' : 'Show password'
                    }
                    className="absolute inset-y-0 right-3 flex items-center z-10 cursor-pointer"
                  >
                    {passwordVisible ? (
                      <Eye className="text-gray-500" />
                    ) : (
                      <EyeOff className="text-gray-500" />
                    )}
                  </button>
                )}

                {/* Error Tooltip */}
                {error && showError && (
                  <div
                    role="alert"
                    className="absolute left-0 top-full mt-2 z-20 w-full"
                  >
                    <div className="relative bg-red-600 text-white text-xs px-3 py-2 rounded-md shadow-md">
                      <span className="absolute -top-1 left-5 w-2 h-2 bg-red-600 rotate-45" />
                      {error}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isButtonEnabled}
                className={`float-end p-3 rounded-2xl transition-colors duration-200 ${
                  isButtonEnabled
                    ? 'bg-primary-2 text-signUp-2 bg-primary'
                    : 'bg-signUp-0 text-gray-500'
                }`}
              >
                <SubmitIcon
                  className={`w-full ${
                    isButtonEnabled ? 'text-signUp-2' : 'text-gray-500'
                  }`}
                />
              </button>
            </form>
          </div>

          <span className="absolute bottom-0 text-customWhite flex w-[40%] justify-between pb-2 text-secondary-2 text-xs font-semibold">
            <p>© SHOT Café! : A Point of Sale System 2023</p>
            <p>v2.0</p>
          </span>
        </div>
      </div>
    </>
  )
}

export default SignIn
