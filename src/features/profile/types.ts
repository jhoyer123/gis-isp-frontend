import type { UserListItem } from "@/features/users/types";

export type ProfileUser = UserListItem;

// type activate two factor authentication
export interface SetupResponse {
  claveSecreta: string;
  uriOtpAuth: string;
}

export interface BackupCodesResponse {
  codigosRespaldo: string[];
}
