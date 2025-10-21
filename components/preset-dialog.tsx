"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Save } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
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

interface PresetDialogProps {
  currentState: any
  onSave: () => void
}

export function PresetDialog({ currentState, onSave }: PresetDialogProps) {
  const [open, setOpen] = useState(false)
  const [presetName, setPresetName] = useState("")
  const [showOverwriteDialog, setShowOverwriteDialog] = useState(false)
  const [existingPresetId, setExistingPresetId] = useState<string | null>(null)

  const savePreset = (overwrite = false) => {
    if (!presetName.trim()) return

    const presets = JSON.parse(localStorage.getItem("mockup-presets") || "[]")
    const existingIndex = presets.findIndex((p: any) => p.name === presetName)

    if (existingIndex !== -1 && !overwrite) {
      setExistingPresetId(presets[existingIndex].id)
      setShowOverwriteDialog(true)
      return
    }

    const preset = {
      id: overwrite && existingPresetId ? existingPresetId : Date.now().toString(),
      name: presetName,
      timestamp: Date.now(),
      state: currentState,
    }

    if (existingIndex !== -1) {
      presets[existingIndex] = preset
    } else {
      presets.push(preset)
    }

    localStorage.setItem("mockup-presets", JSON.stringify(presets))
    onSave()
    setOpen(false)
    setPresetName("")
    setShowOverwriteDialog(false)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Card className="p-4 bg-accent/10 border-accent/20 cursor-pointer hover:bg-accent/20 transition-colors">
            <div className="flex items-center gap-3">
              <Save className="h-5 w-5 text-accent" />
              <div>
                <h3 className="font-semibold text-sm">Als Vorlage speichern</h3>
                <p className="text-xs text-muted-foreground">Aktuelles Mockup für später speichern</p>
              </div>
            </div>
          </Card>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Vorlage speichern</DialogTitle>
            <DialogDescription>
              Speichern Sie Ihr aktuelles Mockup mit allen Einstellungen und Bildern. Sie können es jederzeit laden.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="preset-name">Vorlagenname</Label>
              <Input
                id="preset-name"
                placeholder="Mein tolles Mockup"
                value={presetName}
                onChange={(e) => setPresetName(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Abbrechen
            </Button>
            <Button onClick={() => savePreset(false)} disabled={!presetName.trim()}>
              Vorlage speichern
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={showOverwriteDialog} onOpenChange={setShowOverwriteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Vorhandene Vorlage überschreiben?</AlertDialogTitle>
            <AlertDialogDescription>
              Eine Vorlage mit dem Namen "{presetName}" existiert bereits. Möchten Sie sie überschreiben?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
            <AlertDialogAction onClick={() => savePreset(true)}>Überschreiben</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
