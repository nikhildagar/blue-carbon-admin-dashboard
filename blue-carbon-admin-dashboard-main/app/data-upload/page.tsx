"use client"

import type React from "react"

import { useState } from "react"
import { Upload, Camera, Calendar, TreePine, FileText, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function DataUploadPage() {
  const [uploadStep, setUploadStep] = useState(1)
  const [formData, setFormData] = useState({
    location: "",
    coordinates: "",
    plantingDate: "",
    treeCount: "",
    species: "",
    description: "",
    images: [] as File[],
    droneData: null as File | null,
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...Array.from(e.target.files!)],
      }))
    }
  }

  const handleDroneUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        droneData: e.target.files![0],
      }))
    }
  }

  const recentUploads = [
    {
      id: "UP-001",
      location: "Amazon Basin Sector 7",
      trees: 1250,
      date: "2025-01-05",
      status: "verified",
      hash: "0x7f9a2b8c...",
    },
    {
      id: "UP-002",
      location: "Congo Forest Zone 3",
      trees: 890,
      date: "2025-01-04",
      status: "pending",
      hash: "0x3e5d1a9f...",
    },
    {
      id: "UP-003",
      location: "Borneo Restoration Site",
      trees: 2100,
      date: "2025-01-03",
      status: "verified",
      hash: "0x9c4b7e2a...",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Data Upload & Verification</h1>
        <p className="text-neutral-400">Submit plantation data for blockchain verification</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Form */}
        <div className="lg:col-span-2">
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">New Plantation Data</h2>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= uploadStep ? "bg-green-500 text-white" : "bg-neutral-700 text-neutral-400"
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>

            {uploadStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-white font-medium mb-4">Step 1: Location & Basic Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Location Name</label>
                    <Input
                      placeholder="e.g., Amazon Basin Sector 7"
                      value={formData.location}
                      onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                      className="bg-neutral-900 border-neutral-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">GPS Coordinates</label>
                    <Input
                      placeholder="e.g., -3.4653, -62.2159"
                      value={formData.coordinates}
                      onChange={(e) => setFormData((prev) => ({ ...prev, coordinates: e.target.value }))}
                      className="bg-neutral-900 border-neutral-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Planting Date</label>
                    <Input
                      type="date"
                      value={formData.plantingDate}
                      onChange={(e) => setFormData((prev) => ({ ...prev, plantingDate: e.target.value }))}
                      className="bg-neutral-900 border-neutral-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Number of Trees</label>
                    <Input
                      type="number"
                      placeholder="e.g., 1250"
                      value={formData.treeCount}
                      onChange={(e) => setFormData((prev) => ({ ...prev, treeCount: e.target.value }))}
                      className="bg-neutral-900 border-neutral-600 text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Tree Species</label>
                  <Input
                    placeholder="e.g., Mahogany, Cedar, Mixed Native Species"
                    value={formData.species}
                    onChange={(e) => setFormData((prev) => ({ ...prev, species: e.target.value }))}
                    className="bg-neutral-900 border-neutral-600 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Description</label>
                  <Textarea
                    placeholder="Additional details about the plantation..."
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    className="bg-neutral-900 border-neutral-600 text-white"
                    rows={3}
                  />
                </div>
                <Button onClick={() => setUploadStep(2)} className="bg-green-600 hover:bg-green-700">
                  Next: Upload Evidence
                </Button>
              </div>
            )}

            {uploadStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-white font-medium mb-4">Step 2: Upload Evidence</h3>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Plantation Images</label>
                  <div className="border-2 border-dashed border-neutral-600 rounded-lg p-6 text-center">
                    <Camera className="w-12 h-12 text-neutral-500 mx-auto mb-4" />
                    <p className="text-neutral-400 mb-4">Upload photos of your plantation</p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <Button
                      onClick={() => document.getElementById("image-upload")?.click()}
                      variant="outline"
                      className="border-neutral-600 text-neutral-300"
                    >
                      Choose Images
                    </Button>
                  </div>
                  {formData.images.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm text-green-500">{formData.images.length} images selected</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Drone Survey Data (Optional)
                  </label>
                  <div className="border-2 border-dashed border-neutral-600 rounded-lg p-6 text-center">
                    <Upload className="w-12 h-12 text-neutral-500 mx-auto mb-4" />
                    <p className="text-neutral-400 mb-4">Upload drone survey files (.kml, .geojson)</p>
                    <input
                      type="file"
                      accept=".kml,.geojson,.json"
                      onChange={handleDroneUpload}
                      className="hidden"
                      id="drone-upload"
                    />
                    <Button
                      onClick={() => document.getElementById("drone-upload")?.click()}
                      variant="outline"
                      className="border-neutral-600 text-neutral-300"
                    >
                      Choose File
                    </Button>
                  </div>
                  {formData.droneData && (
                    <div className="mt-2">
                      <p className="text-sm text-green-500">File: {formData.droneData.name}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setUploadStep(1)}
                    variant="outline"
                    className="border-neutral-600 text-neutral-300"
                  >
                    Back
                  </Button>
                  <Button onClick={() => setUploadStep(3)} className="bg-green-600 hover:bg-green-700">
                    Next: Review & Submit
                  </Button>
                </div>
              </div>
            )}

            {uploadStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-white font-medium mb-4">Step 3: Review & Submit</h3>

                <div className="bg-neutral-900 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Location:</span>
                    <span className="text-white">{formData.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Trees:</span>
                    <span className="text-white">{formData.treeCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Species:</span>
                    <span className="text-white">{formData.species}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Images:</span>
                    <span className="text-white">{formData.images.length} files</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => setUploadStep(2)}
                    variant="outline"
                    className="border-neutral-600 text-neutral-300"
                  >
                    Back
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">Submit to Blockchain</Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Uploads */}
        <div>
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Recent Uploads</h2>
            <div className="space-y-3">
              {recentUploads.map((upload) => (
                <div key={upload.id} className="bg-neutral-900 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">{upload.location}</span>
                    <div className="flex items-center gap-1">
                      {upload.status === "verified" ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-4 h-4 rounded-full bg-yellow-500 animate-pulse" />
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-neutral-400 space-y-1">
                    <div className="flex items-center gap-1">
                      <TreePine className="w-3 h-3" />
                      {upload.trees} trees
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {upload.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {upload.hash}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
