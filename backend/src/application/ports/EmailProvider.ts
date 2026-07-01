export type EmailHeader = {
  id: string;
  from: string;
  subject: string;
  date: Date;
  isRead: boolean;
};

export interface EmailProvider {
  fetchInbox(address: string): Promise<EmailHeader[]>;
}

