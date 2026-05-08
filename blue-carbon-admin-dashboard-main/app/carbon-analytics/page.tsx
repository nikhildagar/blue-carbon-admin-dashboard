"use client"

import { useState } from "react"
import { TrendingUp, Leaf, DollarSign, BarChart3, Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CarbonAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")

  const analyticsData = {
    totalCredits: 12847,
    monthlyGrowth: 23.5,
    carbonSequestered: 3211.8,
    marketValue: 64235,
    projectedEarnings: 89420,
  }

  const monthlyData = [
    { month: "Jan", credits: 890, value: 4450 },
    { month: "Feb", credits: 1240, value: 6200 },
    { month: "Mar", credits: 1580, value: 7900 },
    { month: "Apr", credits: 2100, value: 10500 },
    { month: "May", credits: 2890, value: 14450 },
    { month: "Jun", credits: 4147, value: 20735 },
  ]

  const topPerformers = [
    { name: "Reforestation Alliance", credits: 5537, growth: "+18%" },
    { name: "Green Earth NGO", credits: 3855, growth: "+12%" },
    { name: "Carbon Offset Initiative", credits: 2232, growth: "+25%" },
    { name: "Forest Guardians", credits: 1417, growth: "+8%" },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Carbon Credit Analytics</h1>
          <p className="text-neutral-400">Track carbon sequestration and credit generation</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-neutral-800 border border-neutral-700 text-white rounded px-3 py-2"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline" className="border-neutral-600 text-neutral-300 bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Total Credits</p>
              <p className="text-2xl font-bold text-white">{analyticsData.totalCredits.toLocaleString()}</p>
              <p className="text-green-500 text-sm">+{analyticsData.monthlyGrowth}% this month</p>
            </div>
            <Leaf className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">CO₂ Sequestered</p>
              <p className="text-2xl font-bold text-white">{analyticsData.carbonSequestered}t</p>
              <p className="text-green-500 text-sm">+15.2% this month</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Market Value</p>
              <p className="text-2xl font-bold text-white">${analyticsData.marketValue.toLocaleString()}</p>
              <p className="text-green-500 text-sm">+8.7% this month</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Projected Annual</p>
              <p className="text-2xl font-bold text-white">${analyticsData.projectedEarnings.toLocaleString()}</p>
              <p className="text-blue-500 text-sm">Based on trends</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-400 text-sm">Avg Price/Credit</p>
              <p className="text-2xl font-bold text-white">$5.00</p>
              <p className="text-yellow-500 text-sm">Market rate</p>
            </div>
            <Calendar className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credit Generation Chart */}
        <div className="lg:col-span-2 bg-neutral-800 border border-neutral-700 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Credit Generation Trend</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {monthlyData.map((data, index) => (
              <div key={data.month} className="flex flex-col items-center flex-1">
                <div className="w-full bg-neutral-700 rounded-t relative overflow-hidden">
                  <div
                    className="bg-gradient-to-t from-green-600 to-green-400 rounded-t transition-all duration-1000"
                    style={{
                      height: `${(data.credits / Math.max(...monthlyData.map((d) => d.credits))) * 200}px`,
                    }}
                  />
                </div>
                <div className="mt-2 text-center">
                  <div className="text-xs text-neutral-400">{data.month}</div>
                  <div className="text-sm font-medium text-white">{data.credits}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Top Performers</h2>
          <div className="space-y-4">
            {topPerformers.map((performer, index) => (
              <div key={performer.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{performer.name}</div>
                    <div className="text-neutral-400 text-xs">{performer.credits} credits</div>
                  </div>
                </div>
                <div className="text-green-500 text-sm font-medium">{performer.growth}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Insights */}
      <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Market Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-500 mb-2">$4.85 - $5.15</div>
            <div className="text-neutral-400 text-sm">Current Price Range</div>
            <div className="text-green-500 text-xs mt-1">+2.3% from last week</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-500 mb-2">847,392</div>
            <div className="text-neutral-400 text-sm">Global Credits Traded</div>
            <div className="text-blue-500 text-xs mt-1">Last 24 hours</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-500 mb-2">94.2%</div>
            <div className="text-neutral-400 text-sm">Verification Rate</div>
            <div className="text-yellow-500 text-xs mt-1">Platform average</div>
          </div>
        </div>
      </div>
    </div>
  )
}
