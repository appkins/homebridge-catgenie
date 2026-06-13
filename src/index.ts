import { API } from 'homebridge';

import { PLATFORM_NAME } from './settings.js';
import { ExampleHomebridgePlatform } from './platform.js';

import decryptFile from './api.js';

decryptFile("./src/apiKey.age", "./dist/apiCreds.json", "f2e889a0-4b4e-4b6a-ade5-ba464384196c");

/**
 * This method registers the platform with Homebridge
 */
export default (api: API) => {
  api.registerPlatform(PLATFORM_NAME, ExampleHomebridgePlatform);
};
