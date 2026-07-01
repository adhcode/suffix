import { EmailProvider } from "../../application/ports/EmailProvider";

export class DummyEmailProvider implements EmailProvider {
  async fetchInbox(address: string) {
    return [
      {
        id: "1",
        from: "welcome@suffix.com",
        subject: `Welcome ${address}`,
        date: new Date(),
        isRead: false,
      },
      {
        id: "2",
        from: "team@suffix.com",
        subject: "Your inbox is ready",
        date: new Date(Date.now() - 1000 * 60 * 60),
        isRead: true,
      },
    ];
  }
}