export interface QuestionOption {
    label: string
    value: string
  }
  
  export interface Question {
    id: string
    type: 'text' | 'email' | 'number' | 'select' | 'radio' | 'textarea'
    label: string
    helper?: string
    placeholder?: string
    required: boolean
    validation?: string
    options?: QuestionOption[]
    unit?: string
  }
  
  export interface Section {
    id: string
    title: string
    description?: string
    questions: Question[]
  }
  
  export interface Questionnaire {
    id: string
    version: string
    title: string
    description: string
    estimated_duration: string
    sections: Section[]
  }