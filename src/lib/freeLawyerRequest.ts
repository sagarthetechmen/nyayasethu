export interface LawyerRequestDetails {
  phone: string;
  preferred_time: string;
  case_summary: string;
}

export const buildFreeLawyerRequest = (userId: string, details: LawyerRequestDetails) => ({
  user_id: userId,
  payment_id: null,
  phone: details.phone.trim(),
  preferred_time: details.preferred_time.trim() || null,
  case_summary: details.case_summary.trim(),
  status: "pending" as const,
});