import { AppRegistry } from 'react-native';
import App from './src/App.web';
import packageJson from './package.json';

const appName = packageJson.name;

AppRegistry.registerComponent(appName, () => App);
AppRegistry.runApplication(appName, {
  rootTag: document.getElementById('root')
});
