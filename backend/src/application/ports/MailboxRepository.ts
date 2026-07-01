export type  Mailbox = {
  address: string;
};

export interface MailboxRepository {
      findByUser(userId: string): Promise<Mailbox | null>;
}

