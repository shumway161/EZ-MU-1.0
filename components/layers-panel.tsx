"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { GripVertical, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageData {
  id: string
  name: string
  type: "object" | "design"
  url: string
}

interface LayersPanelProps {
  images: ImageData[]
  selectedLayerId: string | null
  onSelectLayer: (id: string) => void
  onReorderLayers: (images: ImageData[]) => void
  onRemoveImage: (id: string) => void
}

export function LayersPanel({
  images,
  selectedLayerId,
  onSelectLayer,
  onReorderLayers,
  onRemoveImage,
}: LayersPanelProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === index) return

    const newImages = [...images]
    const draggedItem = newImages[draggedIndex]
    newImages.splice(draggedIndex, 1)
    newImages.splice(index, 0, draggedItem)

    onReorderLayers(newImages)
    setDraggedIndex(index)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
  }

  const handleTouchStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (draggedIndex === null) return

    const touch = e.touches[0]
    const element = document.elementFromPoint(touch.clientX, touch.clientY)
    const layerElement = element?.closest("[data-layer-index]")

    if (layerElement) {
      const index = Number.parseInt(layerElement.getAttribute("data-layer-index") || "0")
      if (index !== draggedIndex) {
        const newImages = [...images]
        const draggedItem = newImages[draggedIndex]
        newImages.splice(draggedIndex, 1)
        newImages.splice(index, 0, draggedItem)
        onReorderLayers(newImages)
        setDraggedIndex(index)
      }
    }
  }

  const handleTouchEnd = () => {
    setDraggedIndex(null)
  }

  return (
    <div className="mt-4 space-y-2">
      {images.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-4">Keine Ebenen vorhanden</p>
      ) : (
        images.map((image, index) => (
          <div
            key={image.id}
            data-layer-index={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            onTouchStart={() => handleTouchStart(index)}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border transition-all cursor-move",
              selectedLayerId === image.id && "border-primary bg-accent/10",
              draggedIndex === index && "opacity-50",
            )}
            onClick={() => onSelectLayer(image.id)}
          >
            <GripVertical className="h-5 w-5 text-muted-foreground flex-shrink-0" />

            <img
              src={image.url || "/placeholder.svg"}
              alt={image.name}
              className="h-10 w-10 object-cover rounded border flex-shrink-0"
            />

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{image.name}</p>
              <p className="text-xs text-muted-foreground">{image.type === "object" ? "Objekt" : "Motiv"}</p>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 flex-shrink-0"
              onClick={(e) => {
                e.stopPropagation()
                onRemoveImage(image.id)
              }}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        ))
      )}
    </div>
  )
}
