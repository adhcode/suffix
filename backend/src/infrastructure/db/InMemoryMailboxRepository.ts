import { Mailbox } from "../../application/ports/MailboxRepository";

export class InMemoryMailboxRepository {
  private data: Record<string, Mailbox> = {
    "user-1": { address: "alice@omonaija.co" },
    "user-2": { address: "bob@omonaija.co" },
  };

  async findByUser(userId: string): Promise<Mailbox | null> {
    return this.data[userId] || null;
  }
}