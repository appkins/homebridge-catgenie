import { initializeApp } from 'firebase/app';
import fs from "fs"

fs.writeFileSync("info.txt", "Test")

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  //...
  projectId: "petnovations-iot-f42bb",
  apiKey: "AIzaSyAeFxp9UdIsUDSqIvnj19mNK2EmOTtW_Us",
  appId: "1:700655055846:ios:8defc76c11b2e0e9"
};

const app = initializeApp(firebaseConfig);

fs.writeFileSync("info.txt", "Test "+app.name)
console.error("Test "+app.name);  // "[DEFAULT]"