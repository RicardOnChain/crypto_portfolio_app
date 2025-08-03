export interface User{
    uId: string,
    email: string,
    displayName?: string,
    photoURL?: string,
}

export interface AuthState{
    user: User | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    isLogingIn: boolean,
    isSigningUp: boolean,
    isLogingOut: boolean
}
//
//// 
//export interface LoginCredentials {
//  email: string;
//  password: string;
//}
//
//export interface SignupCredentials {
//  email: string;
//  password: string;
//  confirmPassword: string;
//  displayName?: string;
//}
//
//export interface ResetPasswordData {
//  email: string;
//}
//
//
//// Redux Action types
//
//export interface LoginRequest {
//    email: string,
//    password: string,
//}
//
//export interface SignupRequest{
//    email: string,
//    password: string,
//}
//
//// User object returned by Firebase
//export interface FirebaseUser{
//    uId:string,
//    email: string | null,
//    displayName: string | null,
//    photoURL: string | null,
//}
//
//
//export interface FirebaseAuthError {
//    code: string,
//    message: string
//}
//
//export interface AuthResponse {
//    sucess: boolean,
//    user?: User,
//    error: AuthError | null
//}
//
//export interface AuthError{
//    code: string,
//    message: string
//}
//
//
//// Component Prop Types
//
//export interface AuthFormProps {
//  onSubmit: (credentials: LoginCredentials | SignupCredentials) => void;
//  isLoading: boolean;
//  error: string | null;
//}
//
//export interface ProtectedRouteProps {
//  children: React.ReactNode;
//  redirectTo?: string;
//}
//
//
//
//
////// ==========================================
////// Hook Return Types
////// ==========================================
////
////export interface UseAuthReturn {
////  // State
////  user: User | null;
////  isAuthenticated: boolean;
////  isLoading: boolean;
////  error: string | null;
////  
////  // Actions
////  login: (credentials: LoginCredentials) => Promise<void>;
////  signup: (credentials: SignupCredentials) => Promise<void>;
////  logout: () => Promise<void>;
//  resetPassword: (email: string) => Promise<void>;
//  clearError: () => void;
//}
//
//// ==========================================
//// Service Function Types
//// ==========================================
//
//export interface AuthService {
//  login: (email: string, password: string) => Promise<User>;
//  signup: (email: string, password: string, displayName?: string) => Promise<User>;
//  logout: () => Promise<void>;
//  resetPassword: (email: string) => Promise<void>;
//  getCurrentUser: () => Promise<User | null>;
//  onAuthStateChanged: (callback: (user: User | null) => void) => () => void;
//}
//
//// ==========================================
//// Validation Types
//// ==========================================
//
//export interface ValidationError {
//  field: string;
//  message: string;
//}
//
//export interface FormValidation {
//  isValid: boolean;
//  errors: ValidationError[];
//}
//
//// ==========================================
//// Constants for Auth Errors
//// ==========================================
//
//export const AUTH_ERROR_CODES = {
//  EMAIL_ALREADY_EXISTS: 'auth/email-already-in-use',
//  INVALID_EMAIL: 'auth/invalid-email',
//  WEAK_PASSWORD: 'auth/weak-password',
//  USER_NOT_FOUND: 'auth/user-not-found',
//  WRONG_PASSWORD: 'auth/wrong-password',
//  TOO_MANY_REQUESTS: 'auth/too-many-requests',
//  NETWORK_ERROR: 'auth/network-request-failed',
//} as const;
//
//export type AuthErrorCode = typeof AUTH_ERROR_CODES[keyof typeof AUTH_ERROR_CODES];
//
//// ==========================================
//// Utility Types
//// ==========================================
//
//// Extract specific fields from User type
//export type UserEmail = Pick<User, 'email'>;
//export type UserProfile_Minimal = Pick<User, 'uid' | 'email' | 'displayName'>;
//
//// Make certain User fields optional for updates
//export type UserUpdate = Partial<Pick<User, 'displayName' | 'photoURL'>>;
//
//// ==========================================
//// Export everything for easy importing
//// ==========================================
//
