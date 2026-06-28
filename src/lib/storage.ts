import type { Proposal } from "./types";

const STORAGE_KEY = "freelancer_proposals";
const AUTH_KEY = "freelancer_auth";

export function getProposals(): Proposal[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveProposal(proposal: Proposal): void {
  const proposals = getProposals();
  proposals.unshift(proposal);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
}

export function deleteProposal(id: string): void {
  const proposals = getProposals().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
}

export interface UserAuth {
  email: string;
  name: string;
  isLoggedIn: boolean;
}

export function getAuth(): UserAuth | null {
  const data = localStorage.getItem(AUTH_KEY);
  return data ? JSON.parse(data) : null;
}

export function setAuth(user: UserAuth): void {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

export function clearAuth(): void {
  localStorage.removeItem(AUTH_KEY);
}
