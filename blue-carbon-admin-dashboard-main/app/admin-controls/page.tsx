"use client"

import { useState } from "react"
import { Shield, Users, FileCheck, AlertTriangle, Settings, Eye, CheckCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminControlsPage() {
  const [activeTab, setActiveTab] = useState("pending")

  const pendingVerifications = [
    {
      id: "VER-001",
      planter: "Green Earth NGO",
      location: "Amazon Basin Sector 7",
      trees: 1250,
      submittedDate: "2025-01-05",
      images: 8,
      droneData: true,
      priority: "high",
    },
    {
      id: "VER-002",
      planter: "Forest Guardians",
      location: "Congo Basin Zone 3",
      trees: 890,
      submittedDate: "2025-01-04",
      images: 5,
      droneData: false,
      priority: "medium",
    },
    {
      id: "VER-003",
      planter: "Reforestation Alliance",
      location: "Borneo Restoration Site",
      trees: 2100,
      submittedDate: "2025-01-03",
      images: 12,
      droneData: true,
      priority: "high",
    },
  ]

  const systemStats = {
    totalUsers: 1247,
    pendingVerifications: 23,
    verifiedToday: 15,
    flaggedSubmissions: 3,
    systemUptime: "99.8%",
    blockchainSync: "100%",
  }

  const recentActivity = [
    { action: "Verified plantation data", user: "Admin-001", time: "2 minutes ago" },
    { action: "Flagged suspicious submission", user: "Admin-002", time: "15 minutes ago" },
    { action: "Approved new planter registration", user: "Admin-001", time: "1 hour ago" },
    { action: "Updated verification criteria", user: "Admin-003", time: "2 hours ago" },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-500"
      case "medium":
        return "text-yellow-500"
      case "low":
        return "text-green-500"
      default:
        return "text-neutral-500"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Admin Controls</h1>
          <p className="text-neutral-400">Manage verifications and system operations</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-neutral-600 text-neutral-300 bg-transparent">
            <Settings className="w-4 h-4 mr-2" />
            System Settings
          </Button>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Total Users</p>
              <p className="text-xl font-bold text-white">{systemStats.totalUsers}</p>
            </div>
            <Users className="w-6 h-6 text-blue-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Pending</p>
              <p className="text-xl font-bold text-yellow-500">{systemStats.pendingVerifications}</p>
            </div>
            <FileCheck className="w-6 h-6 text-yellow-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Verified Today</p>
              <p className="text-xl font-bold text-green-500">{systemStats.verifiedToday}</p>
            </div>
            <CheckCircle className="w-6 h-6 text-green-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Flagged</p>
              <p className="text-xl font-bold text-red-500">{systemStats.flaggedSubmissions}</p>
            </div>
            <AlertTriangle className="w-6 h-6 text-red-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Uptime</p>
              <p className="text-xl font-bold text-green-500">{systemStats.systemUptime}</p>
            </div>
            <Shield className="w-6 h-6 text-green-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Blockchain</p>
              <p className="text-xl font-bold text-green-500">{systemStats.blockchainSync}</p>
            </div>
            <div className="w-6 h-6 bg-green-500 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Verification Queue */}
        <div className="lg:col-span-2">
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg">
            <div className="p-4 border-b border-neutral-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Verification Queue</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("pending")}
                    className={`px-3 py-1 rounded text-sm ${
                      activeTab === "pending" ? "bg-yellow-600 text-white" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    Pending ({pendingVerifications.length})
                  </button>
                  <button
                    onClick={() => setActiveTab("flagged")}
                    className={`px-3 py-1 rounded text-sm ${
                      activeTab === "flagged" ? "bg-red-600 text-white" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    Flagged (3)
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {pendingVerifications.map((verification) => (
                <div key={verification.id} className="bg-neutral-900 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-medium">{verification.planter}</span>
                        <span
                          className={`text-xs px-2 py-1 rounded ${getPriorityColor(verification.priority)} bg-opacity-20`}
                        >
                          {verification.priority}
                        </span>
                      </div>
                      <div className="text-sm text-neutral-400">{verification.location}</div>
                      <div className="text-sm text-neutral-500">ID: {verification.id}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-medium">{verification.trees} trees</div>
                      <div className="text-xs text-neutral-400">{verification.submittedDate}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-neutral-400">
                      <span>{verification.images} images</span>
                      <span>{verification.droneData ? "Drone data ✓" : "No drone data"}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-neutral-600 text-neutral-300 bg-transparent"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Review
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white bg-transparent"
                      >
                        <X className="w-3 h-3 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6 mb-6">
            <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm text-white">{activity.action}</div>
                    <div className="text-xs text-neutral-400">
                      by {activity.user} • {activity.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button className="w-full justify-start bg-blue-600 hover:bg-blue-700">
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </Button>
              <Button className="w-full justify-start bg-yellow-600 hover:bg-yellow-700">
                <FileCheck className="w-4 h-4 mr-2" />
                Bulk Verification
              </Button>
              <Button className="w-full justify-start bg-red-600 hover:bg-red-700">
                <AlertTriangle className="w-4 h-4 mr-2" />
                System Alerts
              </Button>
              <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
                <Shield className="w-4 h-4 mr-2" />
                Security Logs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
