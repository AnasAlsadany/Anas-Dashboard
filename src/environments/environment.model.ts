export const TEMPORARY_DEMO_OTP = '1111';

export interface DemoCredentials {
  otp: string;
}

export interface Environment {
  production: boolean;

  apiUrl: string;

  demo?: DemoCredentials;

  /**
   * Dev-server only. Opens the dashboard shell without the login API so layout can be reviewed.
   * Production builds replace this file and never set the flag.
   */
  skipAuth?: boolean;
}
