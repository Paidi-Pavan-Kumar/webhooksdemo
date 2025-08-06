import express from "express";
import { Webhook } from "svix";

const router = express.Router();

router.post("/", async (req, res) => {
  const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

  const svixId = req.headers["svix-id"];
  const svixTimestamp = req.headers["svix-timestamp"];
  const svixSignature = req.headers["svix-signature"];

  const payload = JSON.stringify(req.body);

  try {
    const evt = wh.verify(payload, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    });

    const { type, data } = evt;
    console.log(`Webhook Event Received: ${type}`);

    if (type === "user.created") {
      console.log(`✅ New User Created: ${data.first_name} (${data.id})`);
    }

    if (type === "user.updated") {
      console.log(`✏️ User Updated: ${data.id}`);
    }

    if (type === "user.deleted") {
      console.log(`❌ User Deleted: ${data.id}`);
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Webhook verification failed", err);
    res.status(400).json({ success: false });
  }
});

export default router;
