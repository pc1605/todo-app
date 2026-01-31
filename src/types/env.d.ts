declare module 'react-native-config' {
  export interface NativeConfig {
    ENV: string;
    API_BASE_URL: string;
    APP_NAME: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
