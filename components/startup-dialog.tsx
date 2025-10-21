"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, FileImage } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Preset {
  id: string
  name: string
  timestamp: number
  state: any
}

interface StartupDialogProps {
  open: boolean
  onClose: () => void
  onNewMockup: () => void
  onLoadPreset: (preset: Preset) => void
}

export function StartupDialog({ open, onClose, onNewMockup, onLoadPreset }: StartupDialogProps) {
  const [presets, setPresets] = useState<Preset[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    if (open) {
      const savedPresets = JSON.parse(localStorage.getItem("mockup-presets") || "[]")
      setPresets(savedPresets)
    }
  }, [open])

  const filteredPresets = presets.filter((preset) => preset.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Willkommen beim Mockup Generator</DialogTitle>
          <DialogDescription>Neues Mockup erstellen oder gespeicherte Vorlage laden</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Button className="w-full" size="lg" onClick={onNewMockup}>
            <Plus className="h-5 w-5 mr-2" />
            Neues Mockup erstellen
          </Button>

          {presets.length > 0 && (
            <>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Vorlagen suchen..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Gespeicherte Vorlagen</h3>
                <ScrollArea className="h-[300px] pr-4">
                  <div className="space-y-2">
                    {filteredPresets.length > 0 ? (
                      filteredPresets.map((preset) => (
                        <Card
                          key={preset.id}
                          className="p-4 cursor-pointer hover:bg-accent/10 transition-colors"
                          onClick={() => {
                            onLoadPreset(preset)
                            onClose()
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <FileImage className="h-5 w-5 text-muted-foreground" />
                            <div className="flex-1">
                              <p className="font-semibold text-sm">{preset.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(preset.timestamp).toLocaleDateString("de-DE")}
                              </p>
                            </div>
                          </div>
                        </Card>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-8">Keine Vorlagen gefunden</p>
                    )}
                  </div>
                </ScrollArea>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
