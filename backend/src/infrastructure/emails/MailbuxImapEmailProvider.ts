import Imap from "imap";
import { simpleParser } from "mailparser";
import { EmailProvider, EmailHeader } from "../../application/ports/EmailProvider";

type MailbuxConfig = {
  user: string;
  password: string;
  host: string;
  port: number;
  tls: boolean;
};

export class MailbuxImapEmailProvider implements EmailProvider {
  constructor(private readonly config: MailbuxConfig) {}

  fetchInbox(address: string): Promise<EmailHeader[]> {
    return new Promise((resolve, reject) => {
      const imap = new Imap({
        user: this.config.user,
        password: this.config.password,
        host: this.config.host,
        port: this.config.port,
        tls: this.config.tls,
      });

      const emails: EmailHeader[] = [];

      imap.once("ready", () => {
        imap.openBox("INBOX", true, (err) => {
          if (err) return reject(err);

          imap.search(["ALL"], (err, results) => {
            if (err) return reject(err);
            if (!results.length) {
              imap.end();
              return resolve([]);
            }

            const fetch = imap.fetch(results, {
              bodies: "HEADER.FIELDS (FROM SUBJECT DATE)",
              struct: true,
            });

            fetch.on("message", (msg, seqno) => {
              msg.on("body", async (stream) => {
                const parsed = await simpleParser(stream);

                emails.push({
                  id: String(seqno),
                  from: parsed.from?.text ?? "",
                  subject: parsed.subject ?? "",
                  date: parsed.date ?? new Date(),
                  isRead: true,
                });
              });
            });

            fetch.once("end", () => {
              imap.end();
              resolve(emails);
            });
          });
        });
      });

      imap.once("error", reject);
      imap.connect();
    });
  }
}