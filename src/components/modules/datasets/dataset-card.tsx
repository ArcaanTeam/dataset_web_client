"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Database, Download, Eye } from "lucide-react"
import type { DatasetLimited } from "@/lib/datasets"

interface DatasetCardProps {
  dataset: DatasetLimited
  onView: (id: number) => void
  onRequest: (id: number) => void
}

export function DatasetCard({ dataset, onView, onRequest }: DatasetCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-200 hover:border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            <Badge variant="secondary" className="text-xs">
              Dataset
            </Badge>
          </div>
        </div>
        <CardTitle className="text-lg group-hover:text-primary transition-colors">{dataset.name}</CardTitle>
        <CardDescription className="line-clamp-2">
          High-quality dataset ready for analysis and machine learning applications.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>ID: {dataset.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onView(dataset.id)}
              className="hover:bg-primary hover:text-primary-foreground"
            >
              <Eye className="h-4 w-4 mr-1" />
              View
            </Button>
            <Button size="sm" onClick={() => onRequest(dataset.id)} className="bg-primary hover:bg-primary/90">
              <Download className="h-4 w-4 mr-1" />
              Request
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
