export interface QuestionOption {
    label: string
    value: string
  }
  
  export interface Question {
    id: string
    type: 'text' | 'email' | 'number' | 'select' | 'radio' | 'textarea' | 'boolean' | 'scale'
    label?: string  // Pour compatibilité avec ancien format
    text?: string   // Format utilisé dans le JSON actuel
    helper?: string // Pour compatibilité avec ancien format
    help?: string   // Format utilisé dans le JSON actuel
    placeholder?: string
    required: boolean
    validation?: string
    options?: (string | QuestionOption)[]  // Peut être un array de strings ou d'objets
    unit?: string
    min?: number  // Pour les questions de type scale
    max?: number  // Pour les questions de type scale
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