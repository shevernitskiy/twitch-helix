/** App access token used for server-to-server Twitch API requests. */
export type AppToken = {
  /** OAuth access token string. */
  access_token: string;
  /** Token lifetime in seconds. */
  expires_in?: number;
  /** Unix timestamp in milliseconds when the token expires. */
  expires_at?: number;
};

/** User access token obtained via OAuth Authorization Code flow. */
export type UserToken = {
  /** OAuth access token string. */
  access_token: string;
  /** Refresh token used to obtain a new access token when expired. */
  refresh_token: string;
  /** Token lifetime in seconds. */
  expires_in?: number;
  /** Scopes granted by the user. */
  scope?: string[];
  /** Unix timestamp in milliseconds when the token expires. */
  expires_at?: number;
};

/** Result of validating an access token against the Twitch OAuth validation endpoint. */
export type ValidateToken = {
  /** Decoded token metadata, or `null` when the token is invalid or expired. */
  token: {
    client_id: string;
    login?: string;
    scopes: string[] | null;
    expires_in: number;
    user_id?: string;
  } | null;
  /** HTTP status code returned by the validation endpoint (or `0` on network failure). */
  status: number;
  /** Error message returned when validation fails, or empty string on success. */
  message: string;
};
