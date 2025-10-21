"use client"

import type React from "react"

import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Upload, Check, Camera } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface ImageUploadZoneProps {
  label: string
  description: string
  onUpload: (file: File) => void
  hasImage: boolean
  allowCamera?: boolean
  disabled?: boolean
}

export function ImageUploadZone({
  label,
  description,
  onUpload,
  hasImage,
  allowCamera = false,
  disabled = false,
}: ImageUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      onUpload(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (disabled) return
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      onUpload(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  return (
    <Card
      className={cn(
        "relative p-6 border-2 border-dashed transition-colors",
        hasImage && "border-accent bg-accent/5",
        disabled && "opacity-50 cursor-not-allowed",
      )}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        disabled={disabled}
      />

      {allowCamera && (
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />
      )}

      <div className="flex flex-col items-center text-center gap-3">
        {hasImage ? <Check className="h-8 w-8 text-accent" /> : <Upload className="h-8 w-8 text-muted-foreground" />}

        <div>
          <p className="font-semibold text-sm">{label}</p>
          <p className="text-xs text-muted-foreground mt-1">{hasImage ? "Bild hochgeladen" : description}</p>
        </div>

        <div className="flex gap-2 w-full">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 bg-transparent"
            onClick={() => inputRef.current?.click()}
            disabled={disabled}
          >
            <Upload className="h-4 w-4 mr-2" />
            Hochladen
          </Button>
          {allowCamera && (
            <Button variant="outline" size="sm" onClick={() => cameraInputRef.current?.click()} disabled={disabled}>
              <Camera className="h-4 w-4" />
            </Button>
          )}
        </div>

        <p className="text-xs text-muted-foreground">oder Drag & Drop</p>
      </div>
    </Card>
  )
}
