"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Database, Download, FileText } from "lucide-react"
import { DatasetService, type Dataset } from "@/lib/datasets"

interface DatasetDetailModalProps {
  datasetId: number | null
  open: boolean
  onClose: () => void
  onRequest: (id: number) => void
}

export function DatasetDetailModal({ datasetId, open, onClose, onRequest }: DatasetDetailModalProps) {
  const [dataset, setDataset] = useState<Dataset | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (datasetId && open) {
      setLoading(true)
      DatasetService.getDataset(datasetId)
        .then(setDataset)
        .catch(console.error)
        .finally(() => setLoading(false))
    }
  }, [datasetId, open])

  if (!dataset && !loading) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : dataset ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-2">
                <Database className="h-6 w-6 text-primary" />
                <Badge variant="secondary">Dataset</Badge>
              </div>
              <DialogTitle className="text-2xl">{dataset.name}</DialogTitle>
              <DialogDescription className="text-base">{dataset.description}</DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <Separator />

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">File ID</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{dataset.file_id}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Dataset ID</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{dataset.id}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Dataset Information</h3>
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground">
                    This dataset contains high-quality data suitable for various analytical and machine learning
                    applications. The data has been processed and validated to ensure accuracy and consistency.
                  </p>
                  <ul className="text-muted-foreground">
                    <li>Clean, structured data format</li>
                    <li>Comprehensive documentation included</li>
                    <li>Regular updates and maintenance</li>
                    <li>Professional data validation</li>
                  </ul>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between pt-4">
                <div className="text-sm text-muted-foreground">Request access to download this dataset</div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={onClose}>
                    Close
                  </Button>
                  <Button onClick={() => onRequest(dataset.id)}>
                    <Download className="h-4 w-4 mr-2" />
                    Request Access
                  </Button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
