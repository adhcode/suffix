import { FetchInbox } from "./application/usecases/FetchInbox";
import { MailbuxImapEmailProvider } from "./infrastructure/emails/MailbuxImapEmailProvider";
import { InMemoryMailboxRepository } from "./infrastructure/db/InMemoryMailboxRepository";

const emailProvider = new MailbuxImapEmailProvider({
  user: "your@mailbux.com",
  password: "password",
  host: "imap.mailbux.com",
  port: 993,
  tls: true,
});

const mailboxRepo = new InMemoryMailboxRepository();

const fetchInbox = new FetchInbox(emailProvider, mailboxRepo);

// test run
fetchInbox.execute("user-1").then(console.log);