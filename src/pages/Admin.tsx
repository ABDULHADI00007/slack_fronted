import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const Admin = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
          <p className="text-gray-600 mb-6">Manage your Slack clone application</p>
          
          <div className="space-y-4">
            <div className="border border-gray-200 rounded p-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Users</h2>
              <p className="text-gray-600">Manage users and permissions</p>
            </div>
            
            <div className="border border-gray-200 rounded p-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Channels</h2>
              <p className="text-gray-600">Create and manage channels</p>
            </div>
            
            <div className="border border-gray-200 rounded p-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Projects</h2>
              <p className="text-gray-600">Manage projects and teams</p>
            </div>
          </div>

          <Button onClick={() => navigate('/dashboard')} className="mt-6">
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Admin
