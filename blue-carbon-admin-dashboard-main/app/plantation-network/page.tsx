"use client"

import { useState } from "react"
import { Search, MapPin, CheckCircle, Clock, AlertTriangle, Users, TreePine } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function PlantationNetworkPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const planters = [
    {
      id: "PLT-001",
      name: "Green Earth NGO",
      location: "Amazon Basin, Brazil",
      status: "verified",
      treesPlanted: 15420,
      creditsEarned: 3855,
      lastActivity: "2 hours ago",
      verificationLevel: "Level 3",
    },
    {
      id: "PLT-002",
      name: "Forest Guardians",
      location: "Congo Basin, DRC",
      status: "pending",
      treesPlanted: 8930,
      creditsEarned: 2232,
      lastActivity: "1 day ago",
      verificationLevel: "Level 2",
    },
    {
      id: "PLT-003",
      name: "Reforestation Alliance",
      location: "Borneo, Malaysia",
      status: "verified",
      treesPlanted: 22150,
      creditsEarned: 5537,
      lastActivity: "30 minutes ago",
      verificationLevel: "Level 4",
    },
    {
      id: "PLT-004",
      name: "Carbon Offset Initiative",
      location: "Pacific Northwest, USA",
      status: "review",
      treesPlanted: 5670,
      creditsEarned: 1417,
      lastActivity: "5 hours ago",
      verificationLevel: "Level 1",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "review":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />
      default:
        return <Clock className="w-4 h-4 text-neutral-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "text-green-500"
      case "pending":
        return "text-yellow-500"
      case "review":
        return "text-orange-500"
      default:
        return "text-neutral-500"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Plantation Network</h1>
          <p className="text-neutral-400">Monitor and manage registered plantation organizations</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <Input
              placeholder="Search planters..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-neutral-800 border-neutral-700 text-white"
            />
          </div>
          <Button className="bg-green-600 hover:bg-green-700">
            <Users className="w-4 h-4 mr-2" />
            Add Planter
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Total Planters</p>
              <p className="text-2xl font-bold text-white">1,247</p>
            </div>
            <Users className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Verified</p>
              <p className="text-2xl font-bold text-green-500">892</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Pending Review</p>
              <p className="text-2xl font-bold text-yellow-500">234</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Trees Planted</p>
              <p className="text-2xl font-bold text-white">89.4K</p>
            </div>
            <TreePine className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Planters Table */}
      <div className="bg-neutral-800 border border-neutral-700 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-neutral-700">
          <h2 className="text-lg font-semibold text-white">Active Planters</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-900">
              <tr>
                <th className="text-left p-4 text-neutral-400 font-medium">Organization</th>
                <th className="text-left p-4 text-neutral-400 font-medium">Location</th>
                <th className="text-left p-4 text-neutral-400 font-medium">Status</th>
                <th className="text-left p-4 text-neutral-400 font-medium">Trees Planted</th>
                <th className="text-left p-4 text-neutral-400 font-medium">Credits Earned</th>
                <th className="text-left p-4 text-neutral-400 font-medium">Last Activity</th>
                <th className="text-left p-4 text-neutral-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {planters.map((planter) => (
                <tr key={planter.id} className="border-b border-neutral-700 hover:bg-neutral-750">
                  <td className="p-4">
                    <div>
                      <div className="font-medium text-white">{planter.name}</div>
                      <div className="text-sm text-neutral-400">{planter.id}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-neutral-500" />
                      <span className="text-neutral-300">{planter.location}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(planter.status)}
                      <span className={`capitalize ${getStatusColor(planter.status)}`}>{planter.status}</span>
                    </div>
                  </td>
                  <td className="p-4 text-white">{planter.treesPlanted.toLocaleString()}</td>
                  <td className="p-4 text-green-500">{planter.creditsEarned.toLocaleString()}</td>
                  <td className="p-4 text-neutral-400">{planter.lastActivity}</td>
                  <td className="p-4">
                    <Button variant="ghost" size="sm" className="text-green-500 hover:text-green-400">
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
