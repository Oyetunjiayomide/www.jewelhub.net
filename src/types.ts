export type RoleType = "node_operator" | "core_developer" | "project_moderator" | "active_community" | "general_participant" | "malicious_bot" | "whale";

export interface WhitelistProfile {
  id: RoleType;
  name: string;
  description: string;
  tier: "Tier 1 (Guaranteed Access)" | "Tier 2 (Lottery Access)" | "Stage 3/4 Open Public Admission";
  stageAccess: string;
  purchaseCapUsd: number;
}

export interface PresaleStageDetail {
  stage: number;
  name: string;
  price: number;
  allocatedTokens: number;
  grossTargetUsd: number;
  vestingRuleDescription: string;
  tgeUnlockPercent: number;
  cliffMonths: number;
  linearMonths: number;
  purchaseCapUsd: number;
}

export interface AllocationItem {
  name: string;
  percentage: number;
  tokens: number;
  description: string;
  color: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ResourceItem {
  title: string;
  url: string;
  description: string;
}
