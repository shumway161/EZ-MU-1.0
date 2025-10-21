"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface ExportSettingsProps {
  settings: {
    width: number
    height: number
    dpi: number
    format: "png" | "jpg"
  }
  onChange: (settings: ExportSettingsProps["settings"]) => void
}

export function ExportSettings({ settings, onChange }: ExportSettingsProps) {
  const applyPreset = (preset: "default" | "custom" | "fullscreen") => {
    if (preset === "default") {
      onChange({ ...settings, width: 1000, height: 1000 })
    } else if (preset === "custom") {
      onChange({ ...settings, width: 754, height: 1000 })
    } else if (preset === "fullscreen") {
      const screenWidth = window.screen.width
      const screenHeight = window.screen.height
      onChange({ ...settings, width: screenWidth, height: screenHeight })
    }
  }

  return (
    <div className="space-y-4 pb-4 border-b">
      <div className="space-y-2">
        <Label className="text-xs">Zielformat</Label>
        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" size="sm" onClick={() => applyPreset("default")} className="text-xs">
            1000×1000
          </Button>
          <Button variant="outline" size="sm" onClick={() => applyPreset("custom")} className="text-xs">
            754×1000
          </Button>
          <Button variant="outline" size="sm" onClick={() => applyPreset("fullscreen")} className="text-xs">
            Vollbild
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="width" className="text-xs">
            Breite (px)
          </Label>
          <Input
            id="width"
            type="number"
            value={settings.width}
            onChange={(e) => onChange({ ...settings, width: Number.parseInt(e.target.value) || 1000 })}
            className="h-9"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="height" className="text-xs">
            Höhe (px)
          </Label>
          <Input
            id="height"
            type="number"
            value={settings.height}
            onChange={(e) => onChange({ ...settings, height: Number.parseInt(e.target.value) || 1000 })}
            className="h-9"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="dpi" className="text-xs">
          DPI
        </Label>
        <Input
          id="dpi"
          type="number"
          value={settings.dpi}
          onChange={(e) => onChange({ ...settings, dpi: Number.parseInt(e.target.value) || 72 })}
          className="h-9"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs">Format</Label>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={settings.format === "png" ? "default" : "outline"}
            size="sm"
            onClick={() => onChange({ ...settings, format: "png" })}
          >
            PNG
          </Button>
          <Button
            variant={settings.format === "jpg" ? "default" : "outline"}
            size="sm"
            onClick={() => onChange({ ...settings, format: "jpg" })}
          >
            JPG
          </Button>
        </div>
      </div>
    </div>
  )
}
