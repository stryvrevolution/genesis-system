import { z } from "zod";

export const GenesisFormSchema = z.object({
  // --- MODULE 1: SIGNALÉTIQUE & VISION ---
  gender: z.enum(["male", "female"], { required_error: "Requis pour calculs hormonaux" }),
  age: z.number().min(18).max(99),
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  waistCircumference: z.number().min(50).max(200)
    .describe("Critique pour détection IR"),
  hipCircumference: z.number().min(50).max(200)
    .describe("Critique pour ratio WHR"),
  goal: z.enum(["fat_loss", "muscle_gain", "recomp", "health"]),
  emotionalTrigger: z.string().min(10, "Détaillez pour l'analyse motivationnelle"),

  // --- MODULE 2: FORENSIQUE MÉTABOLIQUE ---
  // A. Résistance Insuline
  postMealFatigue: z.enum(["none", "slight", "nap_needed", "food_coma"]),
  hungerFrequency: z.enum(["gt_4h", "3_4h", "lt_2h_intense"]),
  skinSigns: z.array(z.string()).optional(), // Acanthosis, Skin tags

  // B. HPA / Cortisol
  wakeUpSensation: z.enum(["explosive", "diesel", "truck_accident", "impossible"]),
  nightWaking: z.enum(["none", "occasional", "3am_5am_systematic"]),
  energyCrash: z.enum(["none", "14h", "17h_19h_brutal"]),
  saltCravings: z.boolean(),
  dizziness: z.boolean(), // Hypotension orthostatique

  // C. Thyroïde & Inflammation
  coldIntolerance: z.enum(["normal", "occasional", "always_cold"]),
  hairEyebrows: z.array(z.string()).optional(), // Queen Anne sign
  transit: z.enum(["daily", "constipation", "diarrhea"]),
  bloating: z.enum(["never", "post_meal", "pregnant_evening"]),

  // --- MODULE 3: MORPHOTYPE ---
  wristSize: z.enum(["overlap", "touch", "gap"]), // Ecto/Meso/Endo
  teenBodyType: z.enum(["skinny", "athletic", "chubby"]),
  fatStorage: z.enum(["belly", "hips_thighs", "uniform"]), // Androïde vs Gynoïde

  // --- MODULE 4: NEUROTYPE ---
  // A=Dopamine, B=GABA, C=Acetylcholine, D=Serotonine
  newProgramReaction: z.enum(["A", "B", "C", "D"]),
  trainingStyle: z.enum(["A", "B", "C", "D"]),
  routineTolerance: z.enum(["A", "B"]),

  // --- MODULE 5: PSYCHOLOGIE ---
  pastFailures: z.number().min(0),
  failureReasons: z.array(z.string()).optional(),
  allOrNothing: z.enum(["resume_next_meal", "lost_finish_fridge"]), // Flag Rouge
  selfEfficacy: z.number().min(1).max(10), // Échelle 1-10

  // --- MODULE 6: CHRONOBIOLOGIE ---
  wakeTime: z.string(),
  sleepTime: z.string(),
  peakEnergy: z.enum(["morning", "afternoon", "evening"]),
  shiftWork: z.boolean(), // Flag majeur -15pts IPT

  // --- MODULE 7: INFRASTRUCTURE ---
  kitchenTime: z.enum(["lt_15min", "30_60min", "1h_plus"]),
  environment: z.enum(["chef", "total_support", "double_menu", "sabotage"]),
  equipment: z.enum(["commercial_gym", "home_gym", "bodyweight"]),
  budget: z.enum(["tight", "comfortable", "unlimited"]),

  // --- MODULE 8: MÉDICAL ---
  pathologies: z.string().optional(), // Diabète, SOPK...
  medications: z.array(z.string()).optional(), // SSRI, Corticoïdes...
  injuries: z.string().optional(), // Blessures actuelles ou récurrentes
});

export type GenesisFormData = z.infer<typeof GenesisFormSchema>;




