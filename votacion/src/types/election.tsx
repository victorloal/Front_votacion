export interface ElectionPayload {
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  encrypted: boolean;
  anonymous: boolean;
  status_id: number;
  audit_config_id: number | null;
  homomorphic_key_id: number | null;
  tally_result_id: number | null;
}

export interface ElectionResponse {
  uuid: string;
  name: string;
}
