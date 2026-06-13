import age from "age-encryption"
import fs from "fs"
const { Decrypter } = await age()

function decryptFile(path: string = './apiCreds.age', dest: string = './apiCreds.json', passphrase: string = "f2e889a0-4b4e-4b6a-ade5-ba464384196c") {
  const passPhrase = passphrase

  const d = new Decrypter()
  d.addPassphrase(passPhrase)

  fs.readFile(path, 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    const ciphertext = Buffer.from(data, "binary")
    const plaintext = d.decrypt(ciphertext)
    fs.writeFileSync(dest, JSON.stringify(plaintext, null, 2))
  });
}

export default decryptFile