"use client"

import { useCallback, useState } from "react"
import { Upload, X, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface UploadBoxProps {
  onImageUpload: (file: File, preview: string) => void
  preview: string | null
  onClear: () => void
}

export function UploadBox({ onImageUpload, preview, onClear }: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true)
    } else if (e.type === "dragleave") {
      setIsDragging(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }, [])

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const preview = e.target?.result as string
        onImageUpload(file, preview)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  if (preview) {
    return (
      <div className="relative w-full max-w-md mx-auto">
        <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-primary/50 glow-blue">
          <img
            src={preview}
            alt="MRI Preview"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>
        <Button
          onClick={onClear}
          variant="outline"
          size="icon"
          className="absolute -top-3 -right-3 rounded-full border-destructive/50 bg-background hover:bg-destructive hover:text-destructive-foreground transition-all duration-300"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Remove image</span>
        </Button>
        <p className="text-center text-sm text-muted-foreground mt-4">
          <ImageIcon className="inline h-4 w-4 mr-1" />
          MRI scan uploaded successfully
        </p>
      </div>
    )
  }

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={cn(
        "relative w-full max-w-md mx-auto aspect-square rounded-xl border-2 border-dashed transition-all duration-300 cursor-pointer group",
        isDragging
          ? "border-primary bg-primary/10 glow-blue"
          : "border-border hover:border-primary/50 hover:bg-card/50"
      )}
    >
      <input
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        aria-label="Upload MRI scan"
      />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
        <div className={cn(
          "w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300",
          isDragging ? "bg-primary/20 glow-blue" : "bg-card group-hover:bg-primary/10"
        )}>
          <Upload className={cn(
            "h-8 w-8 transition-all duration-300",
            isDragging ? "text-primary animate-bounce" : "text-muted-foreground group-hover:text-primary"
          )} />
        </div>
        
        <h3 className="text-lg font-semibold mb-2 text-foreground">
          {isDragging ? "Drop your MRI scan here" : "Upload MRI Scan"}
        </h3>
        
        <p className="text-sm text-muted-foreground text-center mb-4">
          Drag and drop your MRI image here, or click to browse
        </p>
        
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="px-2 py-1 rounded bg-card border border-border">JPG</span>
          <span className="px-2 py-1 rounded bg-card border border-border">PNG</span>
        </div>
      </div>
    </div>
  )
}
