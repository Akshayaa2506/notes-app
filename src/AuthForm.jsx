import { useState } from 'react'
import { signup, login } from './api'

export default function AuthForm({ onAuth }) {
  const [isSignup, setIsSignup] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = isSignup ? await signup(form) : await login(form)
      onAuth(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const input = 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400'

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-md p-6 w-full max-w-sm space-y-3">
      <h2 className="text-xl font-semibold text-center">{isSignup ? 'Create account' : 'Welcome back'}</h2>
      {isSignup && (
        <input name="name" placeholder="Name" value={form.name} onChange={change} required className={input} />
      )}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required className={input} />
      <input name="password" type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={change} required className={input} />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white py-2 rounded-lg">
        {loading ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in'}
      </button>
      <p className="text-sm text-center text-gray-500">
        {isSignup ? 'Already have an account?' : 'New here?'}{' '}
        <button type="button" onClick={() => { setIsSignup(!isSignup); setError('') }} className="text-indigo-600 underline">
          {isSignup ? 'Log in' : 'Sign up'}
        </button>
      </p>
    </form>
  )
}
