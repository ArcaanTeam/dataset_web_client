const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export interface Dataset {
  id: number
  name: string
  description: string
  file_id: number
}

export interface DatasetLimited {
  id: number
  name: string
}

export class DatasetService {
  static async getDatasets(skip = 0, limit = 10, info?: string): Promise<DatasetLimited[]> {
    const params = new URLSearchParams({
      skip: skip.toString(),
      limit: limit.toString(),
    })

    if (info) {
      params.append("info", info)
    }

    const response = await fetch(`${API_BASE_URL}/dataset/datasets/?${params}`)

    if (!response.ok) {
      throw new Error("Failed to fetch datasets")
    }

    return response.json()
  }

  static async getDataset(id: number): Promise<Dataset> {
    const response = await fetch(`${API_BASE_URL}/dataset/single-dataset/${id}`)

    if (!response.ok) {
      throw new Error("Failed to fetch dataset")
    }

    return response.json()
  }
}
