"use client";

import { DatasetCard } from "@/components/modules/datasets/dataset-card";
import { DatasetDetailModal } from "@/components/modules/datasets/dataset-detail-modal";
import { Header } from "@/components/modules/layout/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DatasetService, type DatasetLimited } from "@/lib/datasets";
import { Database, Filter, Star, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [datasets, setDatasets] = useState<DatasetLimited[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDataset, setSelectedDataset] = useState<number | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const router = useRouter();
  const t = useTranslations();

  useEffect(() => {
    loadDatasets();
  }, []);

  const loadDatasets = async (search?: string) => {
    try {
      setLoading(true);
      const data = await DatasetService.getDatasets(0, 20, search);
      setDatasets(data);
    } catch (error) {
      console.error("Failed to load datasets:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    loadDatasets(query);
  };

  const handleViewDataset = (id: number) => {
    setSelectedDataset(id);
    setShowDetailModal(true);
  };

  const handleRequestDataset = (id: number) => {
    router.push(`/request/${id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} searchQuery={searchQuery} />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 text-balance">
            {t("dashboard.title")}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            {t("dashboard.subtitle")}
          </p>

          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-primary" />
              <span>{t("dashboard.stats.datasets")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span>{t("dashboard.stats.sellers")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" />
              <span>{t("dashboard.stats.quality")}</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-sm">
              <Filter className="h-3 w-3" />
              {t("dashboard.filters.allCategories")}
            </Badge>
            <Select defaultValue="recent">
              <SelectTrigger className="w-40">
                <SelectValue placeholder={t("dashboard.filters.sortBy")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">
                  {t("dashboard.filters.mostRecent")}
                </SelectItem>
                <SelectItem value="popular">
                  {t("dashboard.filters.mostPopular")}
                </SelectItem>
                <SelectItem value="name">
                  {t("dashboard.filters.nameAZ")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="text-sm text-muted-foreground">
            {t("dashboard.datasetsFound", { count: String(datasets.length) })}
          </div>
        </div>

        {/* Dataset Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 bg-card rounded-lg animate-pulse" />
            ))}
          </div>
        ) : datasets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {datasets.map((dataset) => (
              <DatasetCard
                key={dataset.id}
                dataset={dataset}
                onView={handleViewDataset}
                onRequest={handleRequestDataset}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Database className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {t("dashboard.noDatasets.title")}
            </h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery
                ? t("dashboard.noDatasets.searchMessage")
                : t("dashboard.noDatasets.defaultMessage")}
            </p>
            {searchQuery && (
              <Button variant="outline" onClick={() => handleSearch("")}>
                {t("dashboard.noDatasets.clearSearch")}
              </Button>
            )}
          </div>
        )}

        {/* Load More */}
        {datasets.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              {t("dashboard.loadMore")}
            </Button>
          </div>
        )}
      </main>

      <DatasetDetailModal
        datasetId={selectedDataset}
        open={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        onRequest={handleRequestDataset}
      />
    </div>
  );
}
