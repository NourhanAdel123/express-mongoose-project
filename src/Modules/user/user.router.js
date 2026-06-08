import { Router } from "express";
import * as UC from "./user.controller.js";

const router = Router();
router.post("/adduser", UC.add_user);
router.get("/", UC.get_user);
router.patch("/", UC.update_user);
router.delete("/", UC.delete_user);

export default router;
