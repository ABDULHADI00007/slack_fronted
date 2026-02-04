import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const Dashboard = () => {
  const navigate = useNavigate()

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-4">
        <h2 className="text-2xl font-bold mb-8">Slack Clone</h2>
        <div className="space-y-4">
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
            # general
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
            # frontend
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
            # backend
          </Button>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700">
          <h3 className="text-sm font-semibold text-gray-400 mb-4">Direct Messages</h3>
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800 text-sm">
            @alice
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800 text-sm">
            @bob
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800"># general</h1>
          <Button onClick={() => navigate('/admin')}>Admin</Button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-gray-500 text-center py-8">Welcome to #general</p>
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <input 
            type="text" 
            placeholder="Type a message..." 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
        </div>
      </div>
    </div>
  )
}

export default Dashboard