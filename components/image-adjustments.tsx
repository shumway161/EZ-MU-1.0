"use client"

import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface ImageAdjustmentsProps {
  adjustments: {
    brightness: number
    contrast: number
    hue: number
    saturation: number
  }
  onChange: (adjustments: ImageAdjustmentsProps["adjustments"]) => void
  onChangeComplete?: () => void
}

export function ImageAdjustments({ adjustments, onChange, onChangeComplete }: ImageAdjustmentsProps) {
  return (
    <div className="space-y-4">
      {/* Brightness */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Helligkeit</Label>
          <span className="text-xs text-muted-foreground">{adjustments.brightness}%</span>
        </div>
        <Slider
          value={[adjustments.brightness]}
          onValueChange={(value) => onChange({ ...adjustments, brightness: value[0] })}
          onValueCommit={onChangeComplete}
          min={0}
          max={200}
          step={1}
        />
      </div>

      {/* Contrast */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Kontrast</Label>
          <span className="text-xs text-muted-foreground">{adjustments.contrast}%</span>
        </div>
        <Slider
          value={[adjustments.contrast]}
          onValueChange={(value) => onChange({ ...adjustments, contrast: value[0] })}
          onValueCommit={onChangeComplete}
          min={0}
          max={200}
          step={1}
        />
      </div>

      {/* Hue */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Farbton</Label>
          <span className="text-xs text-muted-foreground">{adjustments.hue}°</span>
        </div>
        <Slider
          value={[adjustments.hue]}
          onValueChange={(value) => onChange({ ...adjustments, hue: value[0] })}
          onValueCommit={onChangeComplete}
          min={-180}
          max={180}
          step={1}
        />
      </div>

      {/* Saturation */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs">Sättigung</Label>
          <span className="text-xs text-muted-foreground">{adjustments.saturation}%</span>
        </div>
        <Slider
          value={[adjustments.saturation]}
          onValueChange={(value) => onChange({ ...adjustments, saturation: value[0] })}
          onValueCommit={onChangeComplete}
          min={0}
          max={200}
          step={1}
        />
      </div>
    </div>
  )
}
