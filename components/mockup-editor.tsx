"use client"

import type React from "react"
import { StartupDialog } from "@/components/startup-dialog" // Import StartupDialog

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Download,
  RotateCcw,
  Eraser,
  Undo,
  Redo,
  Menu,
  Trash2,
  Maximize2,
  Minimize2,
  Share2,
  Pin,
  PinOff,
  Layers,
  Upload,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Loader2,
} from "lucide-react"
import { ImageAdjustments } from "@/components/image-adjustments"
import { PresetDialog } from "@/components/preset-dialog"
import { BurgerMenu } from "@/components/burger-menu"
import { LayersPanel } from "@/components/layers-panel"
import { cn } from "@/lib/utils"

interface ImageData {
  id: string
  file: File | null
  url: string
  element: HTMLImageElement
  scale: number
  position: { x: number; y: number }
  rotation: number
  adjustments: {
    brightness: number
    contrast: number
    hue: number
    saturation: number
  }
  type: "object" | "design"
  name: string
}

interface HistoryState {
  images: ImageData[]
  backgroundColor: string
}

interface Preset {
  id: string
  name: string
  timestamp: number
  state: HistoryState
}

export function MockupEditor() {
  const [images, setImages] = useState<ImageData[]>([])
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [resizeHandle, setResizeHandle] = useState<string | null>(null)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, scale: 100 })
  const [backgroundColor, setBackgroundColor] = useState("#f5f5f5")
  const [showExportSettings, setShowExportSettings] = useState(false)
  const [showBurgerMenu, setShowBurgerMenu] = useState(false)
  const [showStartupDialog, setShowStartupDialog] = useState(true)
  const [showLayersPanel, setShowLayersPanel] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isPreviewFixed, setIsPreviewFixed] = useState(false)
  const [history, setHistory] = useState<HistoryState[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [showAdjustments, setShowAdjustments] = useState(false)
  const [exportSettings, setExportSettings] = useState({
    width: 1000,
    height: 1000,
    dpi: 72,
    format: "png" as "png" | "jpg",
  })

  const [formatPreset, setFormatPreset] = useState<"1000x1000" | "754x1000" | "custom" | "fullscreen">("1000x1000")
  const [customWidth, setCustomWidth] = useState(1000)
  const [customHeight, setCustomHeight] = useState(1000)
  const [showLayersOverlay, setShowLayersOverlay] = useState(false)
  const [showAdjustmentsInLayers, setShowAdjustmentsInLayers] = useState(false)
  const [showFormatSettings, setShowFormatSettings] = useState(false)
  const [isRemovingBg, setIsRemovingBg] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const saveToHistory = () => {
    const newState: HistoryState = {
      images: images.map((img) => ({ ...img })),
      backgroundColor,
    }
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(newState)
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
  }

  const undo = () => {
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1]
      setImages(prevState.images)
      setBackgroundColor(prevState.backgroundColor)
      setHistoryIndex(historyIndex - 1)
    }
  }

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1]
      setImages(nextState.images)
      setBackgroundColor(nextState.backgroundColor)
      setHistoryIndex(historyIndex + 1)
    }
  }

  useEffect(() => {
    if (formatPreset === "1000x1000") {
      setExportSettings((prev) => ({ ...prev, width: 1000, height: 1000 }))
    } else if (formatPreset === "754x1000") {
      setExportSettings((prev) => ({ ...prev, width: 754, height: 1000 }))
    } else if (formatPreset === "fullscreen") {
      const size = Math.max(window.innerWidth, window.innerHeight)
      setExportSettings((prev) => ({ ...prev, width: size, height: size }))
    } else if (formatPreset === "custom") {
      setExportSettings((prev) => ({ ...prev, width: customWidth, height: customHeight }))
    }
  }, [formatPreset, customWidth, customHeight])

  useEffect(() => {
    renderCanvas()
  }, [images, backgroundColor, selectedLayerId])

  const loadImage = async (file: File, type: "object" | "design"): Promise<ImageData> => {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file)
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        const id = `${type}-${Date.now()}-${Math.random()}`
        resolve({
          id,
          file,
          url,
          element: img,
          scale: 100,
          position: { x: 0, y: 0 },
          rotation: 0,
          adjustments: { brightness: 100, contrast: 100, hue: 0, saturation: 100 },
          type,
          name: file.name,
        })
      }
      img.onerror = reject
      img.src = url
    })
  }

  const handleImageUpload = async (file: File, type: "object" | "design") => {
    const imageData = await loadImage(file, type)
    const typeImages = images.filter((img) => img.type === type)

    // Limit to 2 objects and 2 designs
    if (typeImages.length >= 2) {
      alert(type === "object" ? "Maximal 2 Objekte erlaubt" : "Maximal 2 Motive erlaubt")
      return
    }

    setImages([...images, imageData])
    setSelectedLayerId(imageData.id)
    saveToHistory()
  }

  const CompactUploadButton = ({
    type,
    count,
  }: {
    type: "object" | "design"
    count: number
  }) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const cameraInputRef = useRef<HTMLInputElement>(null)
    const disabled = count >= 2

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file && file.type.startsWith("image/")) {
        handleImageUpload(file, type)
      }
    }

    return (
      <div className="relative">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />

        <Button
          variant="outline"
          className={cn(
            "w-full justify-start gap-2 transition-colors",
            count > 0 && "border-green-500 bg-green-50 hover:bg-green-100 text-green-700",
            disabled && "opacity-50 cursor-not-allowed",
          )}
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
        >
          {count > 0 ? <Check className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
          <span className="font-medium">
            {type === "object" ? "Objekt" : "Motiv"} {count}/2
          </span>
        </Button>

        {!disabled && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1 h-7 w-7"
            onClick={() => cameraInputRef.current?.click()}
          >
            <Camera className="h-[1.15rem] w-[1.15rem]" />
          </Button>
        )}
      </div>
    )
  }

  const removeBackground = async () => {
    const selectedImage = images.find((img) => img.id === selectedLayerId)
    if (!selectedImage) return

    setIsRemovingBg(true)
    try {
      const { removeBackground: removeBg } = await import("@imgly/background-removal")

      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      canvas.width = selectedImage.element.width
      canvas.height = selectedImage.element.height
      ctx.drawImage(selectedImage.element, 0, 0)

      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((b) => resolve(b!), "image/png")
      })

      const resultBlob = await removeBg(blob)

      const url = URL.createObjectURL(resultBlob)
      const newImg = new Image()
      newImg.crossOrigin = "anonymous"

      await new Promise((resolve, reject) => {
        newImg.onload = resolve
        newImg.onerror = reject
        newImg.src = url
      })

      setImages(images.map((img) => (img.id === selectedLayerId ? { ...img, element: newImg, url } : img)))
      saveToHistory()
    } catch (error) {
      console.error("Hintergrundentfernung fehlgeschlagen:", error)
      alert("Hintergrundentfernung fehlgeschlagen. Bitte versuchen Sie es erneut.")
    } finally {
      setIsRemovingBg(false)
    }
  }

  const removeImage = (id: string) => {
    setImages(images.filter((img) => img.id !== id))
    if (selectedLayerId === id) {
      setSelectedLayerId(null)
    }
    saveToHistory()
  }

  const applyFilters = (ctx: CanvasRenderingContext2D, adjustments: ImageData["adjustments"]) => {
    const { brightness, contrast, hue, saturation } = adjustments
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) hue-rotate(${hue}deg) saturate(${saturation}%)`
  }

  const getImageBounds = (img: ImageData, canvasSize: number) => {
    const baseScale =
      img.type === "object" ? Math.min(canvasSize / img.element.width, canvasSize / img.element.height) * 0.8 : 0.3

    const scale = baseScale * (img.scale / 100)
    const width = img.element.width * scale
    const height = img.element.height * scale
    const x = canvasSize / 2 + img.position.x
    const y = canvasSize / 2 + img.position.y

    return { x, y, width, height, scale }
  }

  const renderCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = 800
    canvas.height = 800

    ctx.fillStyle = backgroundColor
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    images.forEach((img) => {
      ctx.save()
      applyFilters(ctx, img.adjustments)

      const bounds = getImageBounds(img, 800)

      ctx.translate(bounds.x, bounds.y)
      ctx.rotate((img.rotation * Math.PI) / 180)
      ctx.drawImage(img.element, -bounds.width / 2, -bounds.height / 2, bounds.width, bounds.height)

      if (selectedLayerId === img.id) {
        ctx.strokeStyle = "#3b82f6"
        ctx.lineWidth = 2
        ctx.strokeRect(-bounds.width / 2, -bounds.height / 2, bounds.width, bounds.height)

        const handleSize = 12
        ctx.fillStyle = "#3b82f6"

        ctx.fillRect(-bounds.width / 2 - handleSize / 2, -bounds.height / 2 - handleSize / 2, handleSize, handleSize)
        ctx.fillRect(bounds.width / 2 - handleSize / 2, -bounds.height / 2 - handleSize / 2, handleSize, handleSize)
        ctx.fillRect(-bounds.width / 2 - handleSize / 2, bounds.height / 2 - handleSize / 2, handleSize, handleSize)
        ctx.fillRect(bounds.width / 2 - handleSize / 2, bounds.height / 2 - handleSize / 2, handleSize, handleSize)
      }

      ctx.restore()
    })
  }

  const getClickedHandle = (x: number, y: number, img: ImageData): string | null => {
    const bounds = getImageBounds(img, 800)
    const handleSize = 12
    const tolerance = 10

    const corners = [
      { name: "tl", x: bounds.x - bounds.width / 2, y: bounds.y - bounds.height / 2 },
      { name: "tr", x: bounds.x + bounds.width / 2, y: bounds.y - bounds.height / 2 },
      { name: "bl", x: bounds.x - bounds.width / 2, y: bounds.y + bounds.height / 2 },
      { name: "br", x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 },
    ]

    for (const corner of corners) {
      if (Math.abs(x - corner.x) < tolerance && Math.abs(y - corner.y) < tolerance) {
        return corner.name
      }
    }

    return null
  }

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 800
    const y = ((e.clientY - rect.top) / rect.height) * 800

    for (let i = images.length - 1; i >= 0; i--) {
      const img = images[i]
      const bounds = getImageBounds(img, 800)

      if (
        x >= bounds.x - bounds.width / 2 &&
        x <= bounds.x + bounds.width / 2 &&
        y >= bounds.y - bounds.height / 2 &&
        y <= bounds.y + bounds.height / 2
      ) {
        setSelectedLayerId(img.id)
        return
      }
    }

    setSelectedLayerId(null)
  }

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!selectedLayerId) return

    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 800
    const y = ((e.clientY - rect.top) / rect.height) * 800

    const selectedImage = images.find((img) => img.id === selectedLayerId)
    if (!selectedImage) return

    const handle = getClickedHandle(x, y, selectedImage)
    if (handle) {
      setIsResizing(true)
      setResizeHandle(handle)
      setResizeStart({ x, y, scale: selectedImage.scale })
      return
    }

    setIsDragging(true)
    setDragStart({ x: x - selectedImage.position.x, y: y - selectedImage.position.y })
  }

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 800
    const y = ((e.clientY - rect.top) / rect.height) * 800

    if (isResizing && selectedLayerId && resizeHandle) {
      const selectedImage = images.find((img) => img.id === selectedLayerId)
      if (!selectedImage) return

      const bounds = getImageBounds(selectedImage, 800)
      const centerX = bounds.x
      const centerY = bounds.y

      const initialDist = Math.sqrt(Math.pow(resizeStart.x - centerX, 2) + Math.pow(resizeStart.y - centerY, 2))
      const currentDist = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2))

      const scaleFactor = currentDist / initialDist
      const newScale = Math.max(10, Math.min(300, resizeStart.scale * scaleFactor))

      setImages(images.map((img) => (img.id === selectedLayerId ? { ...img, scale: newScale } : img)))
      return
    }

    if (isDragging && selectedLayerId) {
      setImages(
        images.map((img) =>
          img.id === selectedLayerId ? { ...img, position: { x: x - dragStart.x, y: y - dragStart.y } } : img,
        ),
      )
    }
  }

  const handleCanvasMouseUp = () => {
    if (isDragging || isResizing) {
      saveToHistory()
    }
    setIsDragging(false)
    setIsResizing(false)
    setResizeHandle(null)
  }

  const handleCanvasTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent("mousedown", {
      clientX: touch.clientX,
      clientY: touch.clientY,
    })
    handleCanvasMouseDown(mouseEvent as any)
  }

  const handleCanvasTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    const touch = e.touches[0]
    const mouseEvent = new MouseEvent("mousemove", {
      clientX: touch.clientX,
      clientY: touch.clientY,
    })
    handleCanvasMouseMove(mouseEvent as any)
  }

  const exportImage = () => {
    const exportCanvas = document.createElement("canvas")
    const ctx = exportCanvas.getContext("2d")
    if (!ctx) return

    exportCanvas.width = exportSettings.width
    exportCanvas.height = exportSettings.height

    const scaleX = exportSettings.width / 800
    const scaleY = exportSettings.height / 800

    ctx.scale(scaleX, scaleY)

    if (exportSettings.format === "jpg") {
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, 800, 800)
    }

    images.forEach((img) => {
      ctx.save()
      applyFilters(ctx, img.adjustments)
      const bounds = getImageBounds(img, 800)
      ctx.translate(bounds.x, bounds.y)
      ctx.rotate((img.rotation * Math.PI) / 180)
      ctx.drawImage(img.element, -bounds.width / 2, -bounds.height / 2, bounds.width, bounds.height)
      ctx.restore()
    })

    const mimeType = exportSettings.format === "png" ? "image/png" : "image/jpeg"
    const quality = exportSettings.format === "jpg" ? 1.0 : undefined

    exportCanvas.toBlob(
      (blob) => {
        if (!blob) return
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `mockup-${Date.now()}.${exportSettings.format}`
        a.click()
        URL.revokeObjectURL(url)
      },
      mimeType,
      quality,
    )
  }

  const shareImage = async () => {
    const exportCanvas = document.createElement("canvas")
    const ctx = exportCanvas.getContext("2d")
    if (!ctx) return

    exportCanvas.width = exportSettings.width
    exportCanvas.height = exportSettings.height

    const scaleX = exportSettings.width / 800
    const scaleY = exportSettings.height / 800

    ctx.scale(scaleX, scaleY)

    if (exportSettings.format === "jpg") {
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, 800, 800)
    }

    images.forEach((img) => {
      ctx.save()
      applyFilters(ctx, img.adjustments)
      const bounds = getImageBounds(img, 800)
      ctx.translate(bounds.x, bounds.y)
      ctx.rotate((img.rotation * Math.PI) / 180)
      ctx.drawImage(img.element, -bounds.width / 2, -bounds.height / 2, bounds.width, bounds.height)
      ctx.restore()
    })

    const mimeType = exportSettings.format === "png" ? "image/png" : "image/jpeg"
    const quality = exportSettings.format === "jpg" ? 1.0 : undefined

    exportCanvas.toBlob(
      async (blob) => {
        if (!blob) return

        const file = new File([blob], `mockup-${Date.now()}.${exportSettings.format}`, { type: mimeType })

        if (navigator.share && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: "Mockup",
              text: "Schau dir mein Mockup an!",
            })
          } catch (error) {
            console.error("Teilen fehlgeschlagen:", error)
          }
        } else {
          alert("Teilen wird auf diesem Gerät nicht unterstützt")
        }
      },
      mimeType,
      quality,
    )
  }

  const resetAll = () => {
    setImages([])
    setSelectedLayerId(null)
    setBackgroundColor("#f5f5f5")
    saveToHistory()
  }

  const updateSelectedLayer = (updates: Partial<ImageData>) => {
    setImages(images.map((img) => (img.id === selectedLayerId ? { ...img, ...updates } : img)))
  }

  const selectedImage = images.find((img) => img.id === selectedLayerId)

  const objectCount = images.filter((img) => img.type === "object").length
  const designCount = images.filter((img) => img.type === "design").length

  return (
    <>
      <StartupDialog
        open={showStartupDialog}
        onClose={() => setShowStartupDialog(false)}
        onNewMockup={() => {
          resetAll()
          setShowStartupDialog(false)
        }}
        onLoadPreset={(preset) => {
          setImages(preset.state.images)
          setBackgroundColor(preset.state.backgroundColor)
          setShowStartupDialog(false)
        }}
      />

      <BurgerMenu
        open={showBurgerMenu}
        onClose={() => setShowBurgerMenu(false)}
        onNewMockup={resetAll}
        onLoadPreset={(preset) => {
          setImages(preset.state.images)
          setBackgroundColor(preset.state.backgroundColor)
        }}
      />

      <div className="min-h-screen p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 md:mb-8 flex items-center justify-between">
            <h1 className="text-3xl md:text-4xl font-bold text-balance">HHrec - Mockup Creator</h1>
            <Button variant="outline" size="icon" onClick={() => setShowBurgerMenu(true)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
            <div className="space-y-6">
              <div className="grid gap-3 grid-cols-2">
                <CompactUploadButton type="object" count={objectCount} />
                <CompactUploadButton type="design" count={designCount} />
              </div>

              <Card
                className={cn(
                  "p-4 md:p-6",
                  isPreviewFixed && "sticky top-4 max-h-[33vh] overflow-hidden md:static md:max-h-none",
                )}
              >
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-semibold">Vorschau</h2>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setIsPreviewFixed(!isPreviewFixed)}
                    >
                      {isPreviewFixed ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
                    </Button>
                  </div>
                  <div className="flex gap-2 flex-wrap text-sm">
                    <Button
                      variant="outline"
                      size="sm"
                      className="md:hidden bg-transparent"
                      onClick={() => setIsFullscreen(!isFullscreen)}
                    >
                      {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 bg-transparent"
                      onClick={undo}
                      disabled={historyIndex <= 0}
                    >
                      <Undo className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 bg-transparent"
                      onClick={redo}
                      disabled={historyIndex >= history.length - 1}
                    >
                      <Redo className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={removeBackground}
                      disabled={!selectedImage || isRemovingBg}
                    >
                      {isRemovingBg ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Wird verarbeitet...
                        </>
                      ) : (
                        <>
                          <Eraser className="h-4 w-4 mr-2" />
                          Remove BG
                        </>
                      )}
                    </Button>
                    {selectedImage && (
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 bg-transparent"
                        onClick={() => removeImage(selectedImage.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="outline" size="sm" onClick={resetAll}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Clear All
                    </Button>
                  </div>
                </div>

                <div className="mb-4 space-y-3">
                  <button
                    className="w-full flex items-center justify-between text-left text-sm"
                    onClick={() => setShowFormatSettings(!showFormatSettings)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Zielformat ändern</span>
                      <span className="text-xs text-muted-foreground">
                        ({exportSettings.width} × {exportSettings.height}px)
                      </span>
                    </div>
                    {showFormatSettings ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>

                  {showFormatSettings && (
                    <>
                      <div className="flex gap-2 items-end">
                        <div className="flex-1">
                          <Label className="text-sm mb-2 block">Preset</Label>
                          <Select value={formatPreset} onValueChange={(v: any) => setFormatPreset(v)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1000x1000">1000 × 1000 px</SelectItem>
                              <SelectItem value="754x1000">754 × 1000 px</SelectItem>
                              <SelectItem value="fullscreen">Vollbild</SelectItem>
                              <SelectItem value="custom">Freie Eingabe</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {formatPreset === "custom" && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <Label className="text-xs">Breite (px)</Label>
                            <Input
                              type="number"
                              value={customWidth}
                              onChange={(e) => setCustomWidth(Number(e.target.value))}
                              min={100}
                              max={5000}
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Höhe (px)</Label>
                            <Input
                              type="number"
                              value={customHeight}
                              onChange={(e) => setCustomHeight(Number(e.target.value))}
                              min={100}
                              max={5000}
                            />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div
                  ref={containerRef}
                  className={cn(
                    "relative rounded-lg overflow-hidden aspect-square",
                    isFullscreen && "fixed inset-0 z-50 rounded-none aspect-auto",
                  )}
                >
                  <canvas
                    ref={canvasRef}
                    className={cn("w-full h-full", selectedLayerId && "cursor-move")}
                    onClick={handleCanvasClick}
                    onMouseDown={handleCanvasMouseDown}
                    onMouseMove={handleCanvasMouseMove}
                    onMouseUp={handleCanvasMouseUp}
                    onMouseLeave={handleCanvasMouseUp}
                    onTouchStart={handleCanvasTouchStart}
                    onTouchMove={handleCanvasTouchMove}
                    onTouchEnd={handleCanvasMouseUp}
                  />

                  {isFullscreen && (
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute top-4 right-4"
                      onClick={() => setIsFullscreen(false)}
                    >
                      <Minimize2 className="h-5 w-5" />
                    </Button>
                  )}
                </div>

                <div className="mt-4 space-y-2">
                  <Label className="text-sm">Hintergrundfarbe</Label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={backgroundColor}
                      onChange={(e) => {
                        setBackgroundColor(e.target.value)
                        saveToHistory()
                      }}
                      className="h-10 w-full rounded border cursor-pointer"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setBackgroundColor("#f5f5f5")
                        saveToHistory()
                      }}
                    >
                      Zurücksetzen
                    </Button>
                  </div>
                </div>

                {selectedImage && (
                  <div className="mt-4 p-3 bg-accent/10 rounded-lg text-sm">
                    <span className="font-semibold">Ausgewählt: </span>
                    {selectedImage.name}
                  </div>
                )}
              </Card>
            </div>

            <div className="space-y-6">
              {selectedImage && (
                <Card className="p-4 md:p-6">
                  <h2 className="text-lg font-semibold mb-4">
                    {selectedImage.type === "object" ? "Objekt" : "Motiv"} Einstellungen
                  </h2>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Skalierung</Label>
                        <span className="text-sm text-muted-foreground">{selectedImage.scale}%</span>
                      </div>
                      <Slider
                        value={[selectedImage.scale]}
                        onValueChange={(value) => {
                          updateSelectedLayer({ scale: value[0] })
                        }}
                        onValueCommit={saveToHistory}
                        min={10}
                        max={300}
                        step={1}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Drehung</Label>
                        <span className="text-sm text-muted-foreground">{selectedImage.rotation}°</span>
                      </div>
                      <Slider
                        value={[selectedImage.rotation]}
                        onValueChange={(value) => {
                          updateSelectedLayer({ rotation: value[0] })
                        }}
                        onValueCommit={saveToHistory}
                        min={-180}
                        max={180}
                        step={1}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Position X</Label>
                        <span className="text-sm text-muted-foreground">{Math.round(selectedImage.position.x)}px</span>
                      </div>
                      <Slider
                        value={[selectedImage.position.x]}
                        onValueChange={(value) => {
                          updateSelectedLayer({ position: { ...selectedImage.position, x: value[0] } })
                        }}
                        onValueCommit={saveToHistory}
                        min={-400}
                        max={400}
                        step={1}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Position Y</Label>
                        <span className="text-sm text-muted-foreground">{Math.round(selectedImage.position.y)}px</span>
                      </div>
                      <Slider
                        value={[selectedImage.position.y]}
                        onValueChange={(value) => {
                          updateSelectedLayer({ position: { ...selectedImage.position, y: value[0] } })
                        }}
                        onValueCommit={saveToHistory}
                        min={-400}
                        max={400}
                        step={1}
                      />
                    </div>

                    <div className="border-t pt-4">
                      <button
                        className="w-full flex items-center justify-between text-left mb-2"
                        onClick={() => setShowAdjustmentsInLayers(!showAdjustmentsInLayers)}
                      >
                        <h3 className="text-sm font-semibold">Bildanpassungen</h3>
                        {showAdjustmentsInLayers ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>

                      {showAdjustmentsInLayers && (
                        <ImageAdjustments
                          adjustments={selectedImage.adjustments}
                          onChange={(adjustments) => {
                            updateSelectedLayer({ adjustments })
                          }}
                          onChangeComplete={saveToHistory}
                        />
                      )}
                    </div>

                    <Button variant="destructive" className="w-full" onClick={() => removeImage(selectedImage.id)}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Bild entfernen
                    </Button>
                  </div>
                </Card>
              )}

              <Card className="p-4 md:p-6">
                <h2 className="text-lg font-semibold mb-4">Export</h2>

                <div className="space-y-3">
                  <div>
                    <Label className="text-sm mb-2 block">Format</Label>
                    <Select
                      value={exportSettings.format}
                      onValueChange={(v: "png" | "jpg") => setExportSettings((prev) => ({ ...prev, format: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="png">PNG (transparent)</SelectItem>
                        <SelectItem value="jpg">JPG (100% Qualität)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm mb-2 block">DPI</Label>
                    <Input
                      type="number"
                      value={exportSettings.dpi}
                      onChange={(e) => setExportSettings((prev) => ({ ...prev, dpi: Number(e.target.value) }))}
                      min={72}
                      max={300}
                    />
                  </div>

                  <Button
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={exportImage}
                    disabled={images.length === 0}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Exportieren {exportSettings.format.toUpperCase()}
                  </Button>

                  <div className="text-xs text-muted-foreground text-center">
                    {exportSettings.width} × {exportSettings.height}px • RGB • {exportSettings.dpi} DPI
                    {exportSettings.format === "png" && " • Transparent"}
                    {exportSettings.format === "jpg" && " • 100% Qualität"}
                  </div>
                </div>
              </Card>

              <PresetDialog
                currentState={{
                  images,
                  backgroundColor,
                }}
                onSave={saveToHistory}
              />
            </div>
          </div>
        </div>

        <div className="fixed bottom-6 left-6 z-40">
          <Button
            className="h-12 w-12 rounded-full shadow-lg bg-zinc-700 hover:bg-zinc-800"
            size="icon"
            onClick={() => setShowLayersOverlay(!showLayersOverlay)}
          >
            <Layers className="h-5 w-5" />
          </Button>

          {showLayersOverlay && (
            <Card className="absolute bottom-16 left-0 w-80 max-h-96 overflow-y-auto p-4 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Ebenen ({images.length})</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowLayersOverlay(false)}>
                  ×
                </Button>
              </div>
              <LayersPanel
                images={images}
                selectedLayerId={selectedLayerId}
                onSelectLayer={setSelectedLayerId}
                onReorderLayers={setImages}
                onRemoveImage={removeImage}
              />
            </Card>
          )}
        </div>

        <div className="md:hidden fixed bottom-6 right-6 flex gap-3 z-40">
          <Button
            className="h-12 w-12 rounded-full shadow-lg bg-slate-400/90 hover:bg-slate-500"
            size="icon"
            onClick={shareImage}
            disabled={images.length === 0}
          >
            <Share2 className="h-5 w-5" />
          </Button>
          <Button
            className="h-14 w-14 rounded-full shadow-lg bg-green-600 hover:bg-green-700"
            size="icon"
            onClick={exportImage}
            disabled={images.length === 0}
          >
            <Download className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </>
  )
}
