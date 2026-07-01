import { EmailProvider } from "../ports/EmailProvider";
import { MailboxRepository } from "../ports/MailboxRepository";



export class FetchInbox {
    constructor(
     private emailProvider: EmailProvider,
     private mailboxRepo: MailboxRepository
    ){}
    async execute(userId : string){
        const mailbox = await this.mailboxRepo.findByUser(userId);

        if (!mailbox) {
            throw new Error ("mailbox not found")
        }

        return this.emailProvider.fetchInbox(mailbox.address)
    }
}