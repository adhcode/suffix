import express from "express";

import { FetchInbox } from "./src/application/usecases/FetchInbox";
import { DummyEmailProvider } from "./src/infrastructure/emails/DummyEmailProvider";
import { InMemoryMailboxRepository } from "./src/infrastructure/db/InMemoryMailboxRepository";

import { InboxController } from "./src/controllers/InboxController";
import { inboxRoutes } from "./src/routes/inbox.routes";

const app = express();
app.use(express.json());

// --- wiring (dependency injection)
const mailboxRepo = new InMemoryMailboxRepository();
const emailProvider = new DummyEmailProvider();
const fetchInbox = new FetchInbox(emailProvider, mailboxRepo);

const inboxController = new InboxController(fetchInbox);

// --- routes
app.use("/inbox", inboxRoutes(inboxController));

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});