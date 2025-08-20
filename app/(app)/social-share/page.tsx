"use client"
import React, { useState, useEffect, useRef } from "react"
import { CldImage } from "next-cloudinary"

const socialFormats = {
  "Instagram Square (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Instagram Portrait (4:5)": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Twitter Post (16:9)": { width: 1200, height: 675, aspectRatio: "16:9" },
  "Twitter Header (3:1)": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Facebook Cover (205:78)": { width: 820, height: 312, aspectRatio: "205:78" },
}

type SocialFormat = keyof typeof socialFormats

export default function SocialShare() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>("Instagram Square (1:1)")
  const [isUploading, setIsUploading] = useState(false)
  const [isTransforming, setIsTransforming] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true)
    }
  }, [selectedFormat, uploadedImage])

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await fetch("/api/image-upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Failed to upload image")

      const data = await response.json()
      setUploadedImage(data.publicId)
    } catch (error) {
      console.log(error)
      alert("Failed to upload image")
    } finally {
      setIsUploading(false)
    }
  }

  const handleDownload = () => {
    if (!imageRef.current) return

    fetch(imageRef.current.src)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a")

        link.href = url
        link.download = `${selectedFormat.replace(/\s+/g, "_").toLowerCase()}.png`

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent drop-shadow-md">
          Social Media Image Creator
        </h1>

        {/* Upload */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-3">Upload an Image</h2>
          <input
            type="file"
            onChange={handleFileUpload}
            className="file-input file-input-bordered w-full max-w-md"
          />

          {isUploading && (
            <div className="mt-4">
              <progress className="progress progress-primary w-full"></progress>
            </div>
          )}
        </div>

        {/* Format Selection */}
        {uploadedImage && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-3">Select Social Media Format</h2>
            <select
              className="select select-bordered w-full max-w-md"
              value={selectedFormat}
              onChange={(e) => setSelectedFormat(e.target.value as SocialFormat)}
            >
              {Object.keys(socialFormats).map((format) => (
                <option key={format} value={format}>
                  {format}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Preview */}
        {uploadedImage && (
          <div className="mt-10">
            <h3 className="text-lg font-semibold mb-3">Preview</h3>
            <div className="relative flex justify-center p-4 rounded-xl bg-black/30 border border-white/10 shadow-inner">
              {isTransforming && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md rounded-xl z-10">
                  <span className="loading loading-spinner loading-lg text-purple-400"></span>
                </div>
              )}
              <CldImage
                width="960"
                height="600"
                src={uploadedImage}
                sizes="100vw"
                alt="Uploaded preview"
                aspectRatio={socialFormats[selectedFormat].aspectRatio}
                gravity="auto"
                ref={imageRef}
                onLoad={() => setIsTransforming(false)}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        )}

        {/* Download Button */}
        {uploadedImage && (
          <div className="mt-8 flex justify-end">
            <button
              className="px-6 py-3 rounded-xl font-semibold text-lg bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 hover:scale-105 transform transition duration-300 shadow-lg"
              onClick={handleDownload}
            >
              Download for {selectedFormat}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
