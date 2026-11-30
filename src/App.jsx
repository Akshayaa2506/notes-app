import { useState } from 'react'
import AuthForm from './AuthForm'
import Notes from './Notes'

export default function App() {
  // Keep the login in localStorage so a refresh doesn't log you out
  const [auth, setAuth] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('auth')) || null
    } catch {
      return null
    }
  })

  function handleAuth(data) {
    localStorage.setItem('auth', JSON.stringify(data))
    setAuth(data)
  }

  function logout() {
    localStorage.removeItem('auth')
    setAuth(null)
  }

  return (
    <div className="min-h-screen bg-indigo-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-indigo-700">📝 Notes App</h1>
        {auth && (
          <div className="text-sm flex items-center gap-3">
            <span className="text-gray-600">Hi, {auth.user.name}</span>
            <button onClick={logout} className="border border-indigo-300 text-indigo-700 px-3 py-1 rounded-lg">
              Log out
            </button>
          </div>
        )}
      </div>

      {auth ? <Notes token={auth.token} onLogout={logout} /> : <AuthForm onAuth={handleAuth} />}
    </div>
  )
}
