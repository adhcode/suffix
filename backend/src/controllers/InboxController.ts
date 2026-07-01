import { InboxParams } from "../schemas/inbox.schema";

export class InboxController {
  async getInbox(params: InboxParams) {
    const { userId } = params;

    // userId is now guaranteed to be string
    return {
      userId,
      messages: [],
    };
  }
}