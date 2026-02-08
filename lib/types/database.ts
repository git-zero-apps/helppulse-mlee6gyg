// Auto-generated database types from ZERO Builder
// Do not edit manually
export interface Profiles {
  id: string;
  full_name: string;
  role: string;
  avatar_url: string | null;
  status: string;
  subscription_plan?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProfilesInsert {
  full_name: string;
  role?: string;
  avatar_url: string | null;
  status?: string;
  subscription_plan?: string | null;
}

export interface Customers {
  id?: string;
  user_id: string | null;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  total_tickets: number;
  created_at: string;
  updated_at: string;
}

export interface CustomersInsert {
  user_id: string | null;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  total_tickets?: number;
}

export interface Tickets {
  id?: string;
  user_id: string | null;
  customer_id: string | null;
  assigned_agent_id: string | null;
  subject: string;
  description: string;
  status: string;
  priority: string;
  category: string | null;
  source: string;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface TicketsInsert {
  user_id: string | null;
  customer_id: string | null;
  assigned_agent_id: string | null;
  subject: string;
  description: string;
  status?: string;
  priority?: string;
  category: string | null;
  source?: string;
  resolved_at: string | null;
}

export interface TicketReplies {
  id?: string;
  ticket_id: string;
  author_id: string | null;
  author_name: string;
  author_role: string;
  message_body: string;
  attachments?: Record<string, unknown> | null;
  is_internal_note: boolean;
  created_at: string;
  updated_at: string;
}

export interface TicketRepliesInsert {
  ticket_id: string;
  author_id: string | null;
  author_name: string;
  author_role: string;
  message_body: string;
  attachments?: Record<string, unknown> | null;
  is_internal_note?: boolean;
}

export interface KnowledgeBaseCategories {
  id?: string;
  user_id: string | null;
  name: string;
  description: string | null;
  display_order: number;
  article_count: number;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeBaseCategoriesInsert {
  user_id: string | null;
  name: string;
  description: string | null;
  display_order?: number;
  article_count?: number;
}

export interface KnowledgeBaseArticles {
  id?: string;
  user_id: string | null;
  category_id: string | null;
  author_id: string | null;
  title: string;
  body: string;
  status: string;
  view_count: number;
  helpful_votes: number;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeBaseArticlesInsert {
  user_id: string | null;
  category_id: string | null;
  author_id: string | null;
  title: string;
  body: string;
  status?: string;
  view_count?: number;
  helpful_votes?: number;
}

export interface CannedResponses {
  id?: string;
  user_id: string | null;
  author_id: string | null;
  title: string;
  body_text: string;
  category: string | null;
  use_count: number;
  created_at: string;
  updated_at: string;
}

export interface CannedResponsesInsert {
  user_id: string | null;
  author_id: string | null;
  title: string;
  body_text: string;
  category: string | null;
  use_count?: number;
}

export interface SatisfactionSurveys {
  id?: string;
  ticket_id: string;
  customer_id: string | null;
  rating: number | null;
  feedback: string | null;
  created_at: string;
}

export interface SatisfactionSurveysInsert {
  ticket_id: string;
  customer_id: string | null;
  rating: number | null;
  feedback: string | null;
}
