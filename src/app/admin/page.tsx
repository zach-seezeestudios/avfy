'use client'

<<<<<<< HEAD
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { BarChart3, Users, Calendar, TrendingUp, Heart, Share2, Search } from 'lucide-react'

interface AdminData {
  users: any[]
  meetings: any[]
  stats: {
    totalUsers: number
    completedAssessments: number
    totalRsvps: number
    upcomingMeetings: number
    totalDonations: number
    donationVolume: number
  }
}

export default function AdminPanel() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [data, setData] = useState<AdminData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
=======
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, Edit, Trash2, Save, User } from 'lucide-react'
import { useToast } from '@/components/ui/toast'

interface TeamMember {
  id: string
  name: string
  title: string
  bio: string
  role?: string
  imageUrl?: string
  email?: string
  phone?: string
}

export default function AdminTeam() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { showToast } = useToast()
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    bio: '',
    role: '',
    imageUrl: '',
    email: '',
    phone: ''
  })
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
<<<<<<< HEAD
      fetchAdminData()
      const interval = setInterval(() => fetchAdminData(true), 15000)
=======
      fetchMembers()
      // Poll for updates every 3 seconds
      const interval = setInterval(fetchMembers, 3000)
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
      return () => clearInterval(interval)
    }
  }, [status])

<<<<<<< HEAD
  const fetchAdminData = async (isBackground = false) => {
    try {
      if (!isBackground) {
        setLoading(true)
      } else {
        setRefreshing(true)
      }
      const response = await fetch('/api/admin/data', { cache: 'no-store' })
      if (!response.ok) {
        if (response.status === 403) {
          setError('You do not have admin access.')
          router.push('/dashboard')
          return
        }
        throw new Error('Failed to fetch admin data')
      }
      const adminData = await response.json()
      setData((adminData && adminData.data) ? adminData.data : adminData)
    } catch (err) {
      setError('Failed to load admin data')
      console.error(err)
    } finally {
      if (!isBackground) {
        setLoading(false)
      } else {
        setRefreshing(false)
      }
    }
  }

  if (status === 'loading' || loading) {
    return <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center"><p>Loading admin panel...</p></div>
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-semibold mb-4">{error}</p>
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-700">← Back to Dashboard</Link>
        </div>
=======
  const fetchMembers = async () => {
    try {
      const response = await fetch('/api/team', { cache: 'no-store' })
      if (response.ok) {
        const data = await response.json()
        setMembers(data)
      } else if (loading) {
        const error = await response.json()
        showToast(error.error || 'Failed to fetch team members', 'error')
      }
    } catch (error: any) {
      if (loading) {
        showToast(error.message || 'Failed to fetch team members', 'error')
      }
      console.error('Failed to fetch team members:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      if (editing) {
        const response = await fetch(`/api/team/${editing}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })

        if (response.ok) {
          showToast('Team member updated successfully', 'success')
          setEditing(null)
          resetForm()
          fetchMembers()
        } else {
          const error = await response.json()
          showToast(error.error || 'Failed to update team member', 'error')
        }
      } else {
        const response = await fetch('/api/team', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })

        if (response.ok) {
          showToast('Team member added successfully', 'success')
          setCreating(false)
          resetForm()
          fetchMembers()
        } else {
          const error = await response.json()
          showToast(error.error || 'Failed to add team member', 'error')
        }
      }
    } catch (error: any) {
      showToast(error.message || 'Failed to save team member', 'error')
      console.error('Failed to save team member:', error)
    }
  }

  const handleEdit = (member: TeamMember) => {
    setEditing(member.id)
    setCreating(true)
    setFormData({
      name: member.name,
      title: member.title,
      bio: member.bio,
      role: member.role || '',
      imageUrl: member.imageUrl || '',
      email: member.email || '',
      phone: member.phone || ''
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this team member?')) return

    try {
      const response = await fetch(`/api/team/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        showToast('Team member deleted successfully', 'success')
        fetchMembers()
      } else {
        const error = await response.json()
        showToast(error.error || 'Failed to delete team member', 'error')
      }
    } catch (error: any) {
      showToast(error.message || 'Failed to delete team member', 'error')
      console.error('Failed to delete team member:', error)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      title: '',
      bio: '',
      role: '',
      imageUrl: '',
      email: '',
      phone: ''
    })
    setEditing(null)
    setCreating(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
      </div>
    )
  }

  return (
<<<<<<< HEAD
    <>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 text-sm">Manage users, meetings, and content</p>
            </div>
            <button
              onClick={() => fetchAdminData(true)}
              disabled={refreshing}
              className="text-sm px-4 py-2 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              {refreshing ? 'Refreshing…' : 'Refresh'}
            </button>
=======
    <div className="min-h-screen bg-gray-900">
      <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-6 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Team Management</h1>
            <p className="text-gray-400">Manage leadership and staff profiles</p>
          </div>
          <div className="flex gap-3">
            {!creating && (
              <button
                onClick={() => setCreating(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
              >
                <Plus className="w-4 h-4" />
                Add Member
              </button>
            )}
            <Link href="/admin" className="text-blue-400 hover:text-blue-300">
              ← Back to Admin
            </Link>
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
          </div>
        </div>
      </header>

<<<<<<< HEAD
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 animate-stagger">
            {[
              { icon: Users, label: 'Total Users', value: data?.stats.totalUsers || 0, color: 'blue' },
              { icon: Calendar, label: 'Completed Assessments', value: data?.stats.completedAssessments || 0, color: 'green' },
              { icon: TrendingUp, label: 'Total RSVPs', value: data?.stats.totalRsvps || 0, color: 'purple' },
              { icon: BarChart3, label: 'Upcoming Meetings', value: data?.stats.upcomingMeetings || 0, color: 'orange' },
              { icon: Heart, label: 'Donations', value: data?.stats.totalDonations || 0, color: 'red', helper: `$${(data?.stats.donationVolume || 0).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}` }
            ].map((stat, idx) => {
              const Icon = stat.icon
              const colorMap = {
                blue: 'bg-blue-100 text-blue-600',
                green: 'bg-green-100 text-green-600',
                purple: 'bg-purple-100 text-purple-600',
                orange: 'bg-orange-100 text-orange-600',
                red: 'bg-red-100 text-red-600'
              }
              return (
                <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-smooth card-hover">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value.toLocaleString()}</p>
                      {stat.helper && <p className="text-sm text-gray-500 mt-1">{stat.helper}</p>}
                    </div>
                    <div className={`${colorMap[stat.color as keyof typeof colorMap]} p-3 rounded-lg transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-stagger">
            {/* Users Section */}
            <div className="lg:col-span-2 animate-slide-up">
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 card-hover">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900">Recent Users</h2>
                  <Link href="/admin/users" className="text-sm text-brand-purple hover:text-brand-purple/90 font-semibold transition-smooth">View All →</Link>
                </div>
                <div className="space-y-3 mb-4 animate-stagger">
                  {data?.users.slice(0, 5).map(user => (
                    <div key={user.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-smooth hover-lift">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{user.name || 'Unknown'}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <span className="text-xs font-semibold text-gray-600">{user.rsvps?.length || 0} RSVPs</span>
                    </div>
                  ))}
                </div>
                <Link href="/admin/users" className="w-full text-center px-4 py-2 bg-brand-purple text-white rounded-lg hover:bg-brand-purple/90 transition-smooth transform hover:scale-105 font-medium text-sm">
                  Manage Users
                </Link>
              </div>
            </div>

            {/* Meetings Section */}
            <div className="lg:col-span-2 animate-slide-up">
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 card-hover">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900">Upcoming Meetings</h2>
                  <Link href="/admin/meetings" className="text-sm text-brand-purple hover:text-brand-purple/90 font-semibold transition-smooth">View All →</Link>
                </div>
                <div className="space-y-3 mb-4 animate-stagger">
                  {data?.meetings.slice(0, 5).map(meeting => (
                    <div key={meeting.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-smooth hover-lift">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">{meeting.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{new Date(meeting.startTime).toLocaleDateString()}</p>
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{meeting.rsvps?.length || 0} RSVPs</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/admin/meetings" className="w-full text-center px-4 py-2 bg-brand-purple text-white rounded-lg hover:bg-brand-purple/90 transition-smooth transform hover:scale-105 font-medium text-sm">
                  Manage Meetings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
=======
      <div className="max-w-7xl mx-auto px-6 py-12">
        {creating && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editing ? 'Edit Team Member' : 'Add Team Member'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="team-name" className="block text-gray-300 font-semibold mb-2">Full Name *</label>
                  <input
                    id="team-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="team-title" className="block text-gray-300 font-semibold mb-2">Title/Position *</label>
                  <input
                    id="team-title"
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                    placeholder="e.g. Medical Director"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="team-bio" className="block text-gray-300 font-semibold mb-2">Bio *</label>
                <textarea
                  id="team-bio"
                  name="bio"
                  value={formData.bio}
                  onChange={e => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  rows={4}
                  placeholder="Professional background and experience..."
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="team-role" className="block text-gray-300 font-semibold mb-2">Role/Department</label>
                  <input
                    id="team-role"
                    name="role"
                    type="text"
                    value={formData.role}
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                    placeholder="e.g. Clinical Services"
                  />
                </div>
                <div>
                  <label htmlFor="team-image" className="block text-gray-300 font-semibold mb-2">Photo URL</label>
                  <input
                    id="team-image"
                    name="imageUrl"
                    type="url"
                    value={formData.imageUrl}
                    onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="team-email" className="block text-gray-300 font-semibold mb-2">Email</label>
                  <input
                    id="team-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  />
                </div>
                <div>
                  <label htmlFor="team-phone" className="block text-gray-300 font-semibold mb-2">Phone</label>
                  <input
                    id="team-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  <Save className="w-4 h-4" />
                  {editing ? 'Update Member' : 'Add Member'}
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

        {/* Team Members List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white mb-6">Team Members ({members.length})</h2>
          
          {members.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-12 text-center border border-gray-700">
              <User className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No team members yet. Add your first member to get started!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {members.map(member => (
                <div key={member.id} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <div className="flex gap-4">
                    {member.imageUrl ? (
                      <img 
                        src={member.imageUrl} 
                        alt={member.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center">
                        <User className="w-10 h-10 text-gray-500" />
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{member.name}</h3>
                      <p className="text-blue-400 mb-2">{member.title}</p>
                      <p className="text-gray-400 text-sm line-clamp-2">{member.bio}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(member)}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm flex-1"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(member.id)}
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
>>>>>>> 09591c305b78b6840aebbd6afbe5132baec8b482
  )
}
