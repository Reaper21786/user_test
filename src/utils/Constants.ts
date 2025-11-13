enum EVALUATION_STATUS {
  PENDING = "PENDING",
  PROCESSING = "PROCESSING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  SUBMITTED = "SUBMITTED",
  ERROR = "ERROR",
  NOT_STARTED = "NOT_STARTED",
  STARTED = "STARTED",
  ENDED = "ENDED"
}

enum ExamStatus {
  CREATED = "CREATED",
  TL_ASSIGNED = "TL_ASSIGNED",
  TL_STRUCTURED = "TL_STRUCTURED",
  CD_ASSIGNED = "CD_ASSIGNED",
  CD_QUESTION_GENERATE = "CD_QUESTION_GENERATE",
  TL_PENDING_APPROVAL = "TL_PENDING_APPROVAL",
  TL_APPROVED = "TL_APPROVED",
  TL_REJECTED = "TL_REJECTED",
  TL_SETS_GENERATED = "TL_SETS_GENERATED",
  RnD_HEAD_APPROVAL = "RnD_HEAD_APPROVAL",
  RnD_HEAD_APPROVED = "RnD_HEAD_APPROVED",
  RnD_HEAD_REJECTED = "RnD_HEAD_REJECTED",
  PUBLISHED = "PUBLISHED",
  INACTIVE = "INACTIVE",
  COMPLETED = "COMPLETED",
  DELETED = "DELETED",
  PENDING = "PENDING",
  PendingRDARROVAL = "Pending R&D Head Approval",
  ASSIGNED_TO_TL = "Assigned to TL"
}
enum AI_ANALYTICS_STATUS {
  PENDING = "PENDING",
  PROCESSING = "PROCESSING",
  COMPLETED = "COMPLETED",
  ERROR = "ERROR"
}

// List of common disposable email domains
const DISPOSABLE_EMAIL_DOMAINS = [
  "tempmail.com",
  "mailinator.com",
  "guerrillamail.com",
  "yopmail.com",
  "throwawaymail.com",
  "temp-mail.org",
  "dispostable.com",
  "maildrop.cc",
  "10minutemail.com",
  "trashmail.com",
  "tempmail.net",
  "fakeinbox.com",
  "sharklasers.com",
  "getairmail.com",
  "getnada.com",
  "tempr.email",
  "disposablemail.com",
  "mailnesia.com",
  "tempmailgen.com",
  "tempmailo.com"
];

export { EVALUATION_STATUS, ExamStatus, AI_ANALYTICS_STATUS, DISPOSABLE_EMAIL_DOMAINS };

/*Syllabus Module*/

export const getContentTypeFromMime = (mimeType: string | undefined): string => {
  if (!mimeType) return "document";
  // debugger;
  if (mimeType.includes("pdf")) return "document";
  if (mimeType.includes("video")) return "video";
  if (mimeType.includes("audio")) return "audio";
  if (mimeType.includes("image")) return "image";
  return "document";
};
