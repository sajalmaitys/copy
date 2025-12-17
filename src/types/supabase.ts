export interface SupabaseUser {
    id: string;
    email: string;
    created_at: string;
    updated_at?: string;
}

export interface SupabaseSession {
    access_token: string;
    refresh_token: string;
    user: SupabaseUser;
    expires_in: number;
}

export interface SupabaseError {
    message: string;
    status: number;
    details?: string;
}