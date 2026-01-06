'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, Edit, Trash2, Eye, Save, Send, Mail } from 'lucide-react'
import { useToast } from '@/components/ui/toast'

interface Newsletter {
  id: string
  title: string
  slug: string
  content: string
  excerpt?: string
  status: 'DRAFT' | 'PUBLISHED'
  imageUrl?: string
  sentAt?: string
  sentCount: number
  publishedAt?: string
  author: {
    name: string
    email: string
  }
}

export default function AdminNewsletter() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { showToast } = useToast()
  const [newsletters, setNewsletters] = useState<Newsletter[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [sending, setSending] = useState<string | null>(null)
<<<<<<< HEAD
  const displayNewsletters = Array.isArray(newsletters) ? newsletters : []
=======
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    imageUrl: '',
    status: 'DRAFT' as 'DRAFT' | 'PUBLISHED'
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
      fetchNewsletters()
      // Poll for updates every 3 seconds
      const interval = setInterval(fetchNewsletters, 3000)
      return () => clearInterval(interval)
    }
  }, [status])

  const fetchNewsletters = async () => {
    try {
      const response = await fetch('/api/admin/newsletter', { cache: 'no-store' })
      if (response.ok) {
        const data = await response.json()
<<<<<<< HEAD
        // Handle hardened API response formats, including nested shapes
        const items = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
            ? data.data
            : Array.isArray(data?.data?.data)
              ? data.data.data
              : []
        setNewsletters(items)
=======
        // Handle new hardened API response format { success: true, data: [...], pagination: {...} }
        const newsletters = Array.isArray(data) ? data : (data.data || [])
        setNewsletters(newsletters)
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
      } else if (response.status === 401) {
        // Unauthorized - redirect to login
        router.push('/login')
      } else if (loading) {
        const error = await response.json()
        showToast(error.error || 'Failed to fetch newsletters', 'error')
      }
    } catch (error: any) {
      if (loading) {
        showToast(error.message || 'Failed to fetch newsletters', 'error')
      }
      console.error('Failed to fetch newsletters:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
<<<<<<< HEAD
    // Validate required fields
    if (!formData.title || !formData.content || !formData.excerpt) {
      showToast('Title, content, and excerpt are required', 'error')
      return
    }

    if (formData.content.length < 10) {
      showToast('Content must be at least 10 characters', 'error')
      return
    }

    try {
      // Build request body - only include imageUrl if it's not empty
      const requestBody: any = {
        title: formData.title,
        content: formData.content,
        excerpt: formData.excerpt,
        status: formData.status
      }

      // Only include imageUrl if it has a value
      if (formData.imageUrl && formData.imageUrl.trim()) {
        requestBody.imageUrl = formData.imageUrl
      }

      if (editing) {
        const newsletter = displayNewsletters.find(n => n.id === editing)
=======
    try {
      if (editing) {
        const newsletter = newsletters.find(n => n.id === editing)
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
        if (!newsletter) return
        
        const response = await fetch(`/api/admin/newsletter/${newsletter.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
<<<<<<< HEAD
          body: JSON.stringify(requestBody)
=======
          body: JSON.stringify(formData)
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
        })

        if (response.ok) {
          showToast('Newsletter updated successfully', 'success')
          setEditing(null)
          resetForm()
          fetchNewsletters()
        } else {
          const error = await response.json()
<<<<<<< HEAD
          showToast(error.error || error.message || 'Failed to update newsletter', 'error')
=======
          showToast(error.error || 'Failed to update newsletter', 'error')
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
        }
      } else {
        const response = await fetch('/api/admin/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
<<<<<<< HEAD
          body: JSON.stringify(requestBody)
=======
          body: JSON.stringify(formData)
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
        })

        if (response.ok) {
          showToast('Newsletter created successfully', 'success')
          setCreating(false)
          resetForm()
          fetchNewsletters()
        } else {
          const error = await response.json()
<<<<<<< HEAD
          showToast(error.error || error.message || 'Failed to create newsletter', 'error')
=======
          showToast(error.error || 'Failed to create newsletter', 'error')
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
        }
      }
    } catch (error: any) {
      showToast(error.message || 'Failed to save newsletter', 'error')
      console.error('Failed to save newsletter:', error)
    }
  }

  const handleEdit = (newsletter: Newsletter) => {
    setEditing(newsletter.id)
    setCreating(true)
    setFormData({
      title: newsletter.title,
      content: newsletter.content,
      excerpt: newsletter.excerpt || '',
      imageUrl: newsletter.imageUrl || '',
      status: newsletter.status
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this newsletter?')) return

    try {
      const response = await fetch(`/api/admin/newsletter/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        showToast('Newsletter deleted successfully', 'success')
        fetchNewsletters()
      } else {
        const error = await response.json()
        showToast(error.error || 'Failed to delete newsletter', 'error')
      }
    } catch (error: any) {
      showToast(error.message || 'Failed to delete newsletter', 'error')
      console.error('Failed to delete newsletter:', error)
    }
  }

  const handleSend = async (id: string) => {
    if (!confirm('Are you sure you want to send this newsletter to all subscribers? This cannot be undone.')) return

    setSending(id)
    try {
      const response = await fetch(`/api/admin/newsletter/${id}/send`, {
<<<<<<< HEAD
        method: 'POST',
        credentials: 'include'
=======
        method: 'POST'
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
      })

      if (response.ok) {
        const data = await response.json()
        showToast(`Newsletter sent to ${data.sentCount} subscribers!`, 'success')
        fetchNewsletters()
      } else {
<<<<<<< HEAD
        // Try to parse JSON error; if HTML/text, surface a readable snippet
        const raw = await response.text()
        try {
          const error = JSON.parse(raw)
          showToast(error.error || error.message || `Failed to send newsletter (${response.status})`, 'error')
        } catch {
          showToast(`Failed to send newsletter (${response.status}). ${raw.slice(0, 120)}...`, 'error')
          console.error('Non-JSON error response:', raw)
        }
=======
        const error = await response.json()
        showToast(error.error || 'Failed to send newsletter', 'error')
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
      }
    } catch (error: any) {
      showToast(error.message || 'Failed to send newsletter', 'error')
      console.error('Failed to send newsletter:', error)
    } finally {
      setSending(null)
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      excerpt: '',
      imageUrl: '',
      status: 'DRAFT'
    })
    setEditing(null)
    setCreating(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-6 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Newsletter Management</h1>
            <p className="text-gray-400">Create and send newsletters to subscribers</p>
          </div>
          <div className="flex gap-3">
            {!creating && (
              <button
                onClick={() => setCreating(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
              >
                <Plus className="w-4 h-4" />
                New Newsletter
              </button>
            )}
            <Link href="/admin" className="text-blue-400 hover:text-blue-300">
              ← Back to Admin
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {creating && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editing ? 'Edit Newsletter' : 'Create New Newsletter'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="newsletter-title" className="block text-gray-300 font-semibold mb-2">Title</label>
                <input
                  id="newsletter-title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  required
                  placeholder="Newsletter title..."
                />
              </div>

              <div>
                <label htmlFor="newsletter-excerpt" className="block text-gray-300 font-semibold mb-2">Excerpt (Preview text)</label>
                <textarea
                  id="newsletter-excerpt"
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  rows={2}
                  placeholder="Brief preview that appears in emails..."
                />
              </div>

              <div>
                <label htmlFor="newsletter-content" className="block text-gray-300 font-semibold mb-2">Content</label>
                <textarea
                  id="newsletter-content"
                  name="content"
                  value={formData.content}
                  onChange={e => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white font-mono text-sm"
                  rows={20}
                  required
                  placeholder="Write your newsletter content here..."
                />
              </div>

              <div>
                <label htmlFor="newsletter-image" className="block text-gray-300 font-semibold mb-2">Image URL (optional)</label>
                <input
                  id="newsletter-image"
                  name="imageUrl"
                  type="url"
                  value={formData.imageUrl}
                  onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label htmlFor="newsletter-status" className="block text-gray-300 font-semibold mb-2">Status</label>
                <select
                  id="newsletter-status"
                  name="status"
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  <Save className="w-4 h-4" />
                  {editing ? 'Update Newsletter' : 'Create Newsletter'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Newsletters List */}
        <div className="space-y-4">
<<<<<<< HEAD
          <h2 className="text-2xl font-bold text-white mb-6">All Newsletters ({displayNewsletters.length})</h2>
          
          {displayNewsletters.map(newsletter => (
=======
          <h2 className="text-2xl font-bold text-white mb-6">All Newsletters ({newsletters.length})</h2>
          
          {newsletters.map(newsletter => (
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
            <div key={newsletter.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-white">{newsletter.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      newsletter.status === 'PUBLISHED' ? 'bg-green-600/20 text-green-400' :
                      'bg-yellow-600/20 text-yellow-400'
                    }`}>
                      {newsletter.status}
                    </span>
                    {newsletter.sentAt && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-600/20 text-purple-400 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        Sent to {newsletter.sentCount}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{newsletter.excerpt}</p>
                  <div className="flex flex-wrap gap-4 text-gray-500 text-sm">
                    <span>By {newsletter.author?.name || 'Unknown'}</span>
                    {newsletter.sentAt && (
                      <span>• Sent on {new Date(newsletter.sentAt).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleEdit(newsletter)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  {!newsletter.sentAt && (
                    <button
                      onClick={() => handleSend(newsletter.id)}
                      disabled={sending === newsletter.id}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      {sending === newsletter.id ? 'Sending...' : 'Send'}
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(newsletter.id)}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {newsletters.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Mail className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>No newsletters yet. Create your first one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
