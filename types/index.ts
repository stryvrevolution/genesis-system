// ============================================
// GENESIS SYSTEM - TypeScript Types
// ============================================

// ============================================
// QUESTIONNAIRES
// ============================================

export type QuestionType = 
  | 'text' 
  | 'email' 
  | 'number' 
  | 'select' 
  | 'multiselect' 
  | 'textarea' 
  | 'boolean'
  | 'scale'
  | 'range';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  required: boolean;
  options?: string[];
  validation?: string;
  placeholder?: string;
  help?: string;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  conditional?: {
    show_if: Record<string, any>;
  };
}

export interface QuestionSection {
  id: string;
  title: string;
  description?: string;
  order: number;
  questions: Question[];
}

export interface Questionnaire {
  metadata: {
    name: string;
    description: string;
    version: string;
    total_questions: number;
    estimated_duration_minutes: number;
    sections: number;
  };
  sections: QuestionSection[];
}

// ============================================
// IPT CALCULATOR (FREE)
// ============================================

export interface CalculatorResponses {
  [key: string]: any;
}

export interface IPTScore {
  total: number; // 0-100
  metabolic: number;
  psychological: number;
  environmental: number;
  infrastructure: number;
}

export interface TopBrake {
  category: string;
  name: string;
  severity: 'low' | 'moderate' | 'high' | 'critical';
  description: string;
}

export interface CalculatorResult {
  id: string;
  email: string;
  first_name?: string;
  responses: CalculatorResponses;
  ipt_score: IPTScore;
  top_brakes: TopBrake[];
  created_at: string;
}

// ============================================
// ASSESSMENTS (PAID TIERS)
// ============================================

export type Tier = 'tier1' | 'tier2' | 'tier3';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type AnalysisStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface BilanResponses {
  [key: string]: any;
}

export interface DetailedIPTScore extends IPTScore {
  physiology: number;
  adherence: number;
  subscores: {
    insulin_resistance: number;
    hpa_axis: number;
    thyroid: number;
    inflammation: number;
    neurotype: number;
    environment: number;
    morphotype: number;
    chronobiology: number;
    pathologies: number;
    training_history: number;
  };
}

export interface Assessment {
  id: string;
  created_at: string;
  updated_at: string;
  
  // Client
  email: string;
  first_name: string;
  last_name: string;
  
  // Payment
  tier: Tier;
  payment_status: PaymentStatus;
  stripe_payment_intent_id?: string;
  amount_paid: number;
  
  // Access
  access_token: string;
  access_token_expires_at: string;
  access_token_used: boolean;
  
  // Bilan Complet
  bilan_responses: BilanResponses;
  bilan_completed: boolean;
  bilan_completed_at?: string;
  
  // Scores
  ipt_score?: DetailedIPTScore;
  
  // Analysis
  analysis_status: AnalysisStatus;
  analysis_completed_at?: string;
  
  // Reports
  report_tier1_url?: string;
  report_complete_url?: string;
  report_sent_at?: string;
}

// ============================================
// BRAKES
// ============================================

export type BrakeCategory =
  | 'metabolic_ir'
  | 'metabolic_hpa'
  | 'metabolic_thyroid'
  | 'metabolic_inflammation'
  | 'psychological_locus'
  | 'psychological_self_efficacy'
  | 'psychological_motivation'
  | 'psychological_emotional_eating'
  | 'psychological_perfectionism'
  | 'environmental_family'
  | 'environmental_work'
  | 'environmental_social'
  | 'morphological'
  | 'chronological'
  | 'pathological'
  | 'infrastructure_time'
  | 'infrastructure_budget'
  | 'infrastructure_equipment';

export type BrakeSeverity = 'low' | 'moderate' | 'high' | 'critical';

export interface Brake {
  id: string;
  assessment_id: string;
  brake_category: BrakeCategory;
  brake_name: string;
  severity: BrakeSeverity;
  confidence: number;
  supporting_data: Record<string, any>;
  correction_strategy: string;
  priority: number;
  estimated_correction_time: string;
  impact_score: number;
  difficulty_score: number;
}

// ============================================
// PRICING
// ============================================

export interface PricingTier {
  id: Tier;
  name: string;
  price: number;
  currency: string;
  stripe_price_id: string;
  features: string[];
  recommended?: boolean;
  cta: string;
}

// ============================================
// API RESPONSES
// ============================================

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface CalculateIPTRequest {
  email: string;
  first_name?: string;
  responses: CalculatorResponses;
}

export interface CalculateIPTResponse extends APIResponse {
  data?: {
    result_id: string;
    ipt_score: IPTScore;
    top_brakes: TopBrake[];
  };
}

export interface CreateCheckoutRequest {
  tier: Tier;
  email: string;
  first_name: string;
  last_name: string;
  calculator_result_id?: string;
}

export interface CreateCheckoutResponse extends APIResponse {
  data?: {
    checkout_url: string;
  };
}

export interface SubmitBilanRequest {
  access_token: string;
  responses: BilanResponses;
}

export interface SubmitBilanResponse extends APIResponse {
  data?: {
    assessment_id: string;
    message: string;
  };
}

// ============================================
// EMAIL TYPES
// ============================================

export type EmailType =
  | 'calculator_result'
  | 'tier1_report'
  | 'bilan_access'
  | 'tier23_report'
  | 'reminder_bilan'
  | 'coaching_welcome';

export interface EmailData {
  to: string;
  type: EmailType;
  data: Record<string, any>;
}

// ============================================
// GENESIS ULTIMATE V3
// ============================================

export interface GenesisPromptContext {
  assessment_id: string;
  tier: Tier;
  responses: BilanResponses;
  previous_steps?: Record<string, any>;
}

export interface GenesisAnalysisOutput {
  extraction?: Record<string, any>;
  cross_correlation?: Record<string, any>;
  ipt_calculation?: DetailedIPTScore;
  brakes?: Brake[];
  protocol?: Record<string, any>;
}
