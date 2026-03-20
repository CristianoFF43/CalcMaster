export type UserPlan = 'free' | 'premium'
export type Role = 'user' | 'admin'
export type ProgressStatus = 'locked' | 'available' | 'in_progress' | 'completed' | 'mastered'

export type Profile = {
  id: string
  display_name: string | null
  email: string | null
  plan: UserPlan
  xp_total: number
  level: number
  streak_current: number
  streak_max: number
  streak_freeze_count: number
  last_activity_date: string | null
  onboarding_done: boolean
}

export type Module = {
  id: string
  title: string
  description: string | null
  phase: number
  order_index: number
  system: 'trachtenberg' | 'vedic' | 'mixed'
  multiplier: string | null
  is_free: boolean
  is_published: boolean
  xp_reward: number
  icon_url: string | null
}

export type Lesson = {
  id: string
  module_id: string
  title: string
  stage: 1 | 2 | 3 | 4 | 5
  order_index: number
  estimated_min: number
  xp_reward: number
  is_published: boolean
}

export type ExerciseType = 'step_by_step' | 'fill_step' | 'full_answer' | 'technique_pick' | 'speed'

export type Exercise = {
  id: string
  lesson_id: string
  type: ExerciseType
  question_data: {
    operand_a?: number
    operand_b?: number
    operation?: string
    technique?: string
    steps?: string[]
    options?: string[]
    hint?: string
    explanation?: string
    prompt?: string
    correct_answer: string | number
  }
  difficulty: number
  order_index: number
}

export type Achievement = {
  id: string
  title: string
  description: string
  icon_url: string | null
  category: 'streak' | 'xp' | 'speed' | 'accuracy' | 'completion' | 'special'
  rule_type: string
  rule_value: number
  xp_reward: number
  is_active: boolean
}
