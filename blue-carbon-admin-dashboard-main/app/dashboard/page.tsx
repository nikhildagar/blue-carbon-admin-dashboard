"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TreePine, Upload, CheckCircle, Clock, Coins, Camera, FileText, Hash } from "lucide-react"

export default function DashboardOverviewPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Plantation Dashboard</h1>
          <p className="text-neutral-400">Track your restoration activities and carbon credits</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Upload className="w-4 h-4 mr-2" />
          Upload New Data
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-neutral-800 border-neutral-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Total Plantations</CardTitle>
            <TreePine className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">2,847</div>
            <p className="text-xs text-green-500">+12% from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-neutral-800 border-neutral-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Verified Records</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">2,341</div>
            <p className="text-xs text-blue-500">82% verification rate</p>
          </CardContent>
        </Card>

        <Card className="bg-neutral-800 border-neutral-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Carbon Credits</CardTitle>
            <Coins className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">1,247</div>
            <p className="text-xs text-yellow-500">Available for trading</p>
          </CardContent>
        </Card>

        <Card className="bg-neutral-800 border-neutral-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-neutral-400">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">506</div>
            <p className="text-xs text-orange-500">Awaiting verification</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Uploads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-neutral-800 border-neutral-700">
          <CardHeader>
            <CardTitle className="text-white">Recent Uploads</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                id: "PLT-2025-001",
                type: "Drone Survey",
                location: "Sector 7-A",
                status: "verified",
                hash: "0x7f9a2b...",
              },
              {
                id: "PLT-2025-002",
                type: "Ground Images",
                location: "Sector 12-B",
                status: "pending",
                hash: "0x3c8d1e...",
              },
              {
                id: "PLT-2025-003",
                type: "Restoration Report",
                location: "Sector 5-C",
                status: "rejected",
                hash: "0x9e4f7a...",
              },
            ].map((upload) => (
              <div
                key={upload.id}
                className="flex items-center justify-between p-3 bg-neutral-900 rounded border border-neutral-700"
              >
                <div className="flex items-center gap-3">
                  {upload.type === "Drone Survey" && <Camera className="w-4 h-4 text-blue-400" />}
                  {upload.type === "Ground Images" && <Camera className="w-4 h-4 text-green-400" />}
                  {upload.type === "Restoration Report" && <FileText className="w-4 h-4 text-purple-400" />}
                  <div>
                    <div className="text-sm font-medium text-white">{upload.id}</div>
                    <div className="text-xs text-neutral-400">
                      {upload.type} • {upload.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      upload.status === "verified"
                        ? "default"
                        : upload.status === "pending"
                          ? "secondary"
                          : "destructive"
                    }
                    className={
                      upload.status === "verified"
                        ? "bg-green-600"
                        : upload.status === "pending"
                          ? "bg-orange-600"
                          : "bg-red-600"
                    }
                  >
                    {upload.status}
                  </Badge>
                  <div className="text-xs text-neutral-500 font-mono">{upload.hash}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Blockchain Status */}
        <Card className="bg-neutral-800 border-neutral-700">
          <CardHeader>
            <CardTitle className="text-white">Blockchain Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-400">Network</span>
              <Badge className="bg-green-600">Polygon Mainnet</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-400">Gas Price</span>
              <span className="text-sm text-white">23 GWEI</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-400">Block Height</span>
              <span className="text-sm text-white font-mono">52,847,392</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-400">Sync Progress</span>
                <span className="text-sm text-white">98%</span>
              </div>
              <Progress value={98} className="h-2" />
            </div>
            <div className="pt-2 border-t border-neutral-700">
              <div className="flex items-center gap-2 text-xs text-green-400">
                <Hash className="w-3 h-3" />
                <span>Last Hash: 0x7f9a2b8c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
