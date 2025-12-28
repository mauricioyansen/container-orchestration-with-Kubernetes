import Vault from "node-vault";

const options: Vault.VaultOptions = {
  apiVersion: process.env.SECRET_VAULT_VERSION,
  endpoint: process.env.SECRET_VAULT_ENDPOINT,
  token: process.env.SECRET_VAULT_TOKEN,
};

export default Vault(options);
