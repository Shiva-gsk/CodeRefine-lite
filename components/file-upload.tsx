"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Upload } from "lucide-react"

interface FileUploadProps {
  onFileUpload: (code: string, fileName: string) => void
}

export default function FileUpload({ onFileUpload }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      processFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      processFile(files[0])
    }
  }

  const processFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      onFileUpload(content, file.name)
    }
    reader.readAsText(file)
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer overflow-hidden ${
        isDragging
          ? "border-primary bg-primary/10 scale-105"
          : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        className="hidden"
        accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.go,.rb,.php,.swift,.kt,.rs,.cs"
      />

      <button
        onClick={() => fileInputRef.current?.click()}
        className="flex flex-col items-center gap-4 w-full relative z-10"
      >
        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center hover:from-primary/30 hover:to-accent/30">
          <Upload className="text-primary hover:text-accent" size={32} />
        </div>
        <div>
          <p className="font-bold text-lg text-foreground">Drop your code file here</p>
          <p className="text-sm text-muted-foreground mt-1">or click to browse</p>
        </div>
      </button>

      <p className="text-xs text-muted-foreground mt-6 relative z-10">
        Supported: JS, TS, Python, Java, C++, Go, Ruby, PHP, Swift, Kotlin, Rust, C#
      </p>
    </div>
  )
}
