export type User = {
  id: number;
  name:string;
  email:string;
  role:"umkm"|"analyst"|"manager";
  image?:string;
  created_at:string;
  updated_at:string;
}

export type UMKM = {
  id: number;
  user_id: number;
  business_name: string;
  address: string;
  created_at: string;
  updated_at: string;
};

export type FinancingScheme = {
  id: number;
  name: string;
  description?: string;
  interest_rate: number;
  max_amount: number;
  max_tenor: number;
  image?: string;
  created_at: string;
  updated_at: string;
};

export type FundingApplication = {
  id: number;
  umkm_id: number;
  scheme_id?: number;
  amount: number;
  tenor: number;
  status: "submitted" | "under_review" | "approved" | "rejected";
  created_at: string;
  updated_at: string;
};

export type ApprovalHistory = {
  id: number;
  application_id: number;
  approver_id: number;
  status: "submitted" | "under_review" | "approved" | "rejected";
  notes?: string;
  created_at: string;
  updated_at: string;
};
