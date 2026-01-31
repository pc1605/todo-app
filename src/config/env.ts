import Config from 'react-native-config';

export const ENV = {
  name: Config.ENV || 'development',
  apiBaseUrl: Config.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  appName: Config.APP_NAME || 'Todo App',
};

export default ENV;
