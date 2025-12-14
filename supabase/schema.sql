-- ============================================
-- GENESIS SYSTEM - Supabase Schema
-- ============================================
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE 1: ipt_calculator_results
-- For FREE IPT Calculator (lead generation)
-- ============================================
CREATE TABLE ipt_calculator_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Contact Info
  email TEXT NOT NULL,
  first_name TEXT,
  
  -- Calculator Responses (40-50 questions)
  responses JSONB NOT NULL DEFAULT '{}',
  
  -- IPT Score Calculated
  ipt_score_total INTEGER NOT NULL,
  ipt_score_metabolic INTEGER,
  ipt_score_psychological INTEGER,
  ipt_score_environmental INTEGER,
  ipt_score_infrastructure INTEGER,
  
  -- Top Brakes Detected
  top_brakes JSONB, -- Array of top 3-5 brakes
  
  -- Conversion Tracking
  converted_to_paid BOOLEAN DEFAULT FALSE,
  paid_tier TEXT, -- 'tier1', 'tier2', 'tier3'
  
  -- Metadata
  user_agent TEXT,
  ip_address TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT
);

-- ============================================
-- TABLE 2: assessments
-- For PAID Tiers (Bilan Complet)
-- ============================================
CREATE TABLE assessments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Client Info
  email TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  
  -- Link to calculator if they did it first
  calculator_result_id UUID REFERENCES ipt_calculator_results(id),
  
  -- Payment Info
  tier TEXT NOT NULL CHECK (tier IN ('tier1', 'tier2', 'tier3')),
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
  stripe_payment_intent_id TEXT UNIQUE,
  stripe_customer_id TEXT,
  amount_paid INTEGER, -- in cents (4700, 19700, 199700)
  currency TEXT DEFAULT 'eur',
  
  -- Access Token for Bilan Complet form
  access_token TEXT UNIQUE,
  access_token_expires_at TIMESTAMPTZ,
  access_token_used BOOLEAN DEFAULT FALSE,
  
  -- Bilan Complet Responses (120-150 questions, 273 data points)
  bilan_responses JSONB DEFAULT '{}',
  bilan_completed BOOLEAN DEFAULT FALSE,
  bilan_completed_at TIMESTAMPTZ,
  
  -- IPT Scores (detailed from bilan complet)
  ipt_score_total INTEGER,
  ipt_score_metabolic INTEGER,
  ipt_score_infrastructure INTEGER,
  ipt_score_psychology INTEGER,
  ipt_score_physiology INTEGER,
  ipt_score_adherence INTEGER,
  
  -- Sub-scores (273 data points aggregated)
  score_insulin_resistance INTEGER,
  score_hpa_axis INTEGER,
  score_thyroid INTEGER,
  score_inflammation INTEGER,
  score_neurotype INTEGER,
  score_environment INTEGER,
  score_morphotype INTEGER,
  score_chronobiology INTEGER,
  score_pathologies INTEGER,
  score_training_history INTEGER,
  
  -- Analysis Status
  analysis_status TEXT DEFAULT 'pending' CHECK (analysis_status IN ('pending', 'processing', 'completed', 'failed')),
  analysis_started_at TIMESTAMPTZ,
  analysis_completed_at TIMESTAMPTZ,
  analysis_error TEXT,
  
  -- Report Generation
  report_tier1_url TEXT, -- For Tier 1 simple report
  report_tier1_generated_at TIMESTAMPTZ,
  
  report_complete_url TEXT, -- For Tier 2/3 complete report
  report_complete_generated_at TIMESTAMPTZ,
  
  report_sent_at TIMESTAMPTZ,
  
  -- Metadata
  form_version TEXT DEFAULT 'v2.0',
  user_agent TEXT,
  ip_address TEXT
);

-- ============================================
-- TABLE 3: assessment_brakes
-- Detected transformation brakes
-- ============================================
CREATE TABLE assessment_brakes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assessment_id UUID NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Brake Classification
  brake_category TEXT NOT NULL CHECK (brake_category IN (
    'metabolic_ir', 
    'metabolic_hpa', 
    'metabolic_thyroid', 
    'metabolic_inflammation',
    'psychological_locus',
    'psychological_self_efficacy',
    'psychological_motivation',
    'psychological_emotional_eating',
    'psychological_perfectionism',
    'environmental_family',
    'environmental_work',
    'environmental_social',
    'morphological',
    'chronological',
    'pathological',
    'infrastructure_time',
    'infrastructure_budget',
    'infrastructure_equipment'
  )),
  
  brake_name TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'moderate', 'high', 'critical')),
  confidence DECIMAL(3,2) CHECK (confidence >= 0 AND confidence <= 1),
  
  -- Evidence & Recommendations
  supporting_data JSONB,
  correction_strategy TEXT,
  priority INTEGER CHECK (priority >= 1 AND priority <= 10),
  estimated_correction_time TEXT,
  
  -- Impact Quantification
  impact_score INTEGER CHECK (impact_score >= 0 AND impact_score <= 100),
  difficulty_score INTEGER CHECK (difficulty_score >= 0 AND difficulty_score <= 100)
);

-- ============================================
-- TABLE 4: analysis_log
-- Track AI analysis steps (debugging)
-- ============================================
CREATE TABLE analysis_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assessment_id UUID NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Analysis Step
  step TEXT NOT NULL CHECK (step IN (
    'extraction',
    'cross_correlation',
    'ipt_calculation',
    'brake_detection',
    'report_generation_tier1',
    'report_generation_complete'
  )),
  status TEXT NOT NULL CHECK (status IN ('started', 'completed', 'failed')),
  
  -- AI Model Info
  model TEXT DEFAULT 'claude-sonnet-4-20250514',
  tokens_used INTEGER,
  duration_ms INTEGER,
  
  -- Error Handling
  error_message TEXT,
  retry_count INTEGER DEFAULT 0,
  
  -- Output Data
  output JSONB
);

-- ============================================
-- TABLE 5: email_deliveries
-- Track all email sends
-- ============================================
CREATE TABLE email_deliveries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Reference
  assessment_id UUID REFERENCES assessments(id) ON DELETE SET NULL,
  calculator_result_id UUID REFERENCES ipt_calculator_results(id) ON DELETE SET NULL,
  
  -- Email Details
  recipient_email TEXT NOT NULL,
  email_type TEXT NOT NULL CHECK (email_type IN (
    'calculator_result',
    'tier1_report',
    'bilan_access',
    'tier23_report',
    'reminder_bilan',
    'coaching_welcome'
  )),
  subject TEXT,
  
  -- Delivery Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'bounced', 'opened')),
  provider_message_id TEXT,
  opened_at TIMESTAMPTZ,
  clicked_at TIMESTAMPTZ,
  
  -- Error
  error_message TEXT
);

-- ============================================
-- INDEXES for Performance
-- ============================================

-- Calculator Results
CREATE INDEX idx_calculator_email ON ipt_calculator_results(email);
CREATE INDEX idx_calculator_created ON ipt_calculator_results(created_at DESC);
CREATE INDEX idx_calculator_converted ON ipt_calculator_results(converted_to_paid);

-- Assessments
CREATE INDEX idx_assessments_email ON assessments(email);
CREATE INDEX idx_assessments_created ON assessments(created_at DESC);
CREATE INDEX idx_assessments_payment_status ON assessments(payment_status);
CREATE INDEX idx_assessments_analysis_status ON assessments(analysis_status);
CREATE INDEX idx_assessments_access_token ON assessments(access_token);
CREATE INDEX idx_assessments_stripe_pi ON assessments(stripe_payment_intent_id);

-- Brakes
CREATE INDEX idx_brakes_assessment ON assessment_brakes(assessment_id);
CREATE INDEX idx_brakes_severity ON assessment_brakes(severity);
CREATE INDEX idx_brakes_category ON assessment_brakes(brake_category);

-- Analysis Log
CREATE INDEX idx_log_assessment ON analysis_log(assessment_id);
CREATE INDEX idx_log_step ON analysis_log(step);

-- Emails
CREATE INDEX idx_emails_recipient ON email_deliveries(recipient_email);
CREATE INDEX idx_emails_assessment ON email_deliveries(assessment_id);

-- ============================================
-- TRIGGERS
-- ============================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_assessments_updated_at 
BEFORE UPDATE ON assessments
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE ipt_calculator_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_brakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_deliveries ENABLE ROW LEVEL SECURITY;

-- Policies: Service role has full access, anon can insert
CREATE POLICY "Service role full access calculator" ON ipt_calculator_results
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Anon can insert calculator results" ON ipt_calculator_results
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Service role full access assessments" ON assessments
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Anon can insert assessments" ON assessments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Service role full access brakes" ON assessment_brakes
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access log" ON analysis_log
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access emails" ON email_deliveries
  FOR ALL USING (auth.role() = 'service_role');

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Generate secure access token
CREATE OR REPLACE FUNCTION generate_access_token()
RETURNS TEXT AS $$
BEGIN
  RETURN encode(gen_random_bytes(32), 'hex');
END;
$$ LANGUAGE plpgsql;

-- Check if access token is valid
CREATE OR REPLACE FUNCTION is_token_valid(token TEXT)
RETURNS BOOLEAN AS $$
DECLARE
  token_record RECORD;
BEGIN
  SELECT * INTO token_record
  FROM assessments
  WHERE access_token = token
    AND access_token_expires_at > NOW()
    AND NOT access_token_used
    AND payment_status = 'completed';
  
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- COMMENTS
-- ============================================

COMMENT ON TABLE ipt_calculator_results IS 'Free IPT Calculator results for lead generation';
COMMENT ON TABLE assessments IS 'Paid assessments (all tiers) with complete bilan data';
COMMENT ON TABLE assessment_brakes IS 'Detected transformation brakes with severity and corrections';
COMMENT ON TABLE analysis_log IS 'Log of AI analysis steps for debugging and monitoring';
COMMENT ON TABLE email_deliveries IS 'Track all email deliveries to clients';
