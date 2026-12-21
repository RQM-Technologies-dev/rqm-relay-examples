# Privacy and access

Hosted tool calls require RQM sign-in, including free calls. RQM Account Core verifies the connection and the permissions for this plugin. RQM can associate tool usage counts with the connected account. The host manages OAuth credentials. Do not enter credentials in chat. Disconnecting the plugin does not delete the RQM account.

Batch signing and verification take place locally. The exported JSON contains file names, sizes, digests, public keys and signatures. Protect it as sensitive metadata. No file contents or secret keys are bundled. The lab discards the signing keys after use. Files and batch proofs are never submitted to chat or stored in your account by this tool.

File encryption and decryption run in the browser. The lab does not upload selected files, keys or passphrases. It does not store them in your account. The locked key download is protected by your passphrase. Decrypted downloads contain readable data. Your download folder, backups, password manager and browser extensions are under your control. Avoid synced folders and keep your passphrase separate.

Signing runs locally. The portable proof includes a file digest, size, public key and signature. Keep the proof safe. It can reveal whether a file matches. The optional account link passes the proof fingerprint through the host to Account Core. Saving requires confirmation and retains the fingerprint and server registration time under your account until removed. No file or key is needed to save a fingerprint.

The inline lab and browser assessment run locally. RQM receives the requested view name when you open the panel. The account dashboard opens separately. The panel does not read your account or send assessment answers to Claude. Opening a page can produce access logs. Neither answers nor generated keys are submitted by the lab. Saved reports are yours to protect. Answers typed in chat are subject to the assistant provider’s retention policies.

Claude sends the project alias and operation to RQM Jobs. Status requests include a request identifier and run number. RQM Account Core verifies identity and consent. Enrollment associates the account and connected agent with a GitHub installation, repository, approved workflow and policy. Results can include private repository links. Treat the conversation and receipts as private.

GitHub Actions checks out trusted project code, may fetch dependencies, runs tests with temporary certificates and may create a branch and draft pull request. RQM validates workflow metadata. The plugin does not request application source, production keys or raw job logs. Claude and GitHub apply their own retention policies.

Disconnect Claude to revoke its connection and remove project access with RQM or uninstall the GitHub App. Cancel active runs on GitHub. Disconnecting does not erase account history, commits or pull requests. RQM retains enrollment data until removal and may retain security, audit and legally required records. See the RQM privacy notice in the plugin listing for retention and deletion requests.

The CNSA 2.0 preview sends only the activity choice to the lab tool. The separate browser tab handles configuration text, certificates, files, secret keys and passphrases locally. Saved scanner reports contain line numbers and algorithm findings without filenames or source text. Proofs include filenames, sizes and hashes. Keep downloads outside synced folders and never share secrets in chat.
