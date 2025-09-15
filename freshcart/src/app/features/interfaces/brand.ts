export interface BrandResponses {
  results: number
  metadata: Metadata
  data: BrandData[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  prevPage: number
}

export interface BrandData {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
