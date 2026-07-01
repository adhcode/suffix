import { Router, Request, Response } from "express";
import { validate } from "../middleware/validate";
import { inboxParamsSchema, InboxParams } from "../schemas/inbox.schema";
import { InboxController } from "../controllers/InboxController";

const router = Router();
const controller = new InboxController();

router.get(
  "/inbox/:userId",
  validate(inboxParamsSchema, "params"),
  async (
    req: Request<InboxParams>,
    res: Response
  ) => {
    const data = await controller.getInbox(req.params);
    res.json({ success: true, data });
  }
);

export default router;