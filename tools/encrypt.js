import age from "age-encryption";
import fs from "fs";
const { Encrypter, Decrypter } = await age();
const e = new Encrypter();
const apiKey = process.argv.slice(2, 3)[0];
const passPhrase = "f2e889a0-4b4e-4b6a-ade5-ba464384196c";
e.setPassphrase(passPhrase);
const ciphertext = e.encrypt(apiKey);
const apiCreds = {
    passPhrase: passPhrase,
    ciphertext: ciphertext,
};
fs.writeFileSync("apiCreds.json", JSON.stringify(apiCreds, null, 2));
//# sourceMappingURL=encrypt.js.map