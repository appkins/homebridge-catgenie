import { initializeApp } from 'firebase/app';
import fs from "fs"

fs.writeFileSync("info.txt", "Test")

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  //...
  projectId: "petnovations-iot-f42bb"
};

const app = initializeApp(firebaseConfig);

fs.writeFileSync("info.txt", "Test "+app.name)
console.error("Test "+app.name);  // "[DEFAULT]"