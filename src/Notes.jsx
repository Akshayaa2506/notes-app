import { useState, useEffect } from 'react'
import { getNotes, addNote, updateNote, deleteNote } from './api'

export default function Notes({ token, onLogout }) {
  const [notes, setNotes] = useState([])
  const [form, setForm] = useState({ title: '', content: '' })
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    try {
      setNotes(await getNotes(token))
    } catch (err) {
      setError(err.message)
      // token expired or invalid -> go back to login
      if (/token/i.test(err.message)) onLogout()
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function submit(e) {
    e.preventDefault()
    setError('')
    try {
      if (editingId) {
        await updateNote(token, editingId, form)
      } else {
        await addNote(token, form)
      }
      setForm({ title: '', content: '' })
      setEditingId(null)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  function startEdit(note) {
    setEditingId(note._id)
    setForm({ title: note.title, content: note.content })
  }

  async function remove(id) {
    if (!confirm('Delete this note?')) return
    try {
      await deleteNote(token, id)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={submit} className="bg-white rounded-2xl shadow-md p-5 mb-6 space-y-3">
        <h2 className="font-semibold">{editingId ? 'Edit note' : 'New note'}</h2>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="Write something..."
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex gap-2">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">
            {editingId ? 'Update' : 'Add note'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => { setEditingId(null); setForm({ title: '', content: '' }) }}
              className="px-4 py-2 rounded-lg border"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading && <p className="text-center text-gray-500">Loading notes...</p>}
      {!loading && notes.length === 0 && (
        <p className="text-center text-gray-500">No notes yet. Add your first one above.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {notes.map((n) => (
          <div key={n._id} className="bg-yellow-100 rounded-xl shadow p-4 flex flex-col">
            <h3 className="font-semibold">{n.title}</h3>
            <p className="text-sm text-gray-700 whitespace-pre-line flex-1 mt-1">{n.content}</p>
            <div className="flex gap-3 mt-3 text-sm">
              <button onClick={() => startEdit(n)} className="text-indigo-700 underline">Edit</button>
              <button onClick={() => remove(n._id)} className="text-red-600 underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
