"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, FileImage, Trash2 } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Preset {
  id: string
  name: string
  timestamp: number
  state: any
}

interface BurgerMenuProps {
  open: boolean
  onClose: () => void
  onNewMockup: () => void
  onLoadPreset: (preset: Preset) => void
}

export function BurgerMenu({ open, onClose, onNewMockup, onLoadPreset }: BurgerMenuProps) {
  const [presets, setPresets] = useState<Preset[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [deletePresetId, setDeletePresetId] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      loadPresets()
    }
  }, [open])

  const loadPresets = () => {
    const savedPresets = JSON.parse(localStorage.getItem("mockup-presets") || "[]")
    setPresets(savedPresets)
  }

  const deletePreset = (id: string) => {
    const updatedPresets = presets.filter((p) => p.id !== id)
    localStorage.setItem("mockup-presets", JSON.stringify(updatedPresets))
    setPresets(updatedPresets)
    setDeletePresetId(null)
  }

  const filteredPresets = presets.filter((preset) => preset.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <>
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent side="left" className="w-[350px] sm:w-[400px]">
          <SheetHeader>
            <SheetTitle>Menü</SheetTitle>
            <SheetDescription>Verwalten Sie Ihre Mockups und Vorlagen</SheetDescription>
          </SheetHeader>

          <div className="space-y-4 mt-6">
            <Button
              className="w-full"
              onClick={() => {
                onNewMockup()
                onClose()
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Neues Mockup
            </Button>

            <div className="pt-4 border-t">
              <h3 className="text-sm font-semibold mb-3">Vorlagen</h3>

              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Vorlagen suchen..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              <ScrollArea className="h-[calc(100vh-300px)]">
                <div className="space-y-2 pr-4">
                  {filteredPresets.length > 0 ? (
                    filteredPresets.map((preset) => (
                      <Card key={preset.id} className="p-3 hover:bg-accent/10 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileImage className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                          <div
                            className="flex-1 cursor-pointer"
                            onClick={() => {
                              onLoadPreset(preset)
                              onClose()
                            }}
                          >
                            <p className="font-semibold text-sm">{preset.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(preset.timestamp).toLocaleDateString("de-DE")}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 flex-shrink-0"
                            onClick={(e) => {
                              e.stopPropagation()
                              setDeletePresetId(preset.id)
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </Card>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      {searchQuery ? "Keine Vorlagen gefunden" : "Noch keine Vorlagen gespeichert"}
                    </p>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!deletePresetId} onOpenChange={() => setDeletePresetId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Vorlage löschen?</AlertDialogTitle>
            <AlertDialogDescription>
              Diese Aktion kann nicht rückgängig gemacht werden. Die Vorlage wird dauerhaft gelöscht.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction onClick={() => deletePresetId && deletePreset(deletePresetId)}>
              Löschen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
