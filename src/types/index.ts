export interface Job {
  id: string
  title: string
  company: string
  location: string
  locationType: 'remote' | 'hybrid' | 'on-site'
  salary: {
    min: number
    max: number
    currency: string
  }
  level: 'entry' | 'mid' | 'senior' | 'lead'
  description: string
  requirements: string[]
  benefits: string[]
  postedDate: Date
  deadline?: Date
  jobType: 'full-time' | 'part-time' | 'contract' | 'freelance'
  category: string
  url?: string
}

export interface Application {
  id: string
  jobId: string
  status: 'applied' | 'interviewed' | 'offered' | 'rejected' | 'accepted'
  appliedDate: Date
  notes: string
  interviewDate?: Date
  interviewType?: 'phone' | 'video' | 'in-person'
}

export interface SavedJob {
  jobId: string
  savedDate: Date
  notes?: string
}
