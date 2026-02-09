import express from "express";
import {
  createSkill,
  deleteSkill,
  getSkill,
  getSkillById,
  updateSkill,
} from "../controllers/controller.skill.js";

import { validate } from "../middlewares/validate.js";
import {
  createSkillValidator,
  updateSkillValidator,
} from "../validators/skillvalidator.js";
import { isAdministrator, protectRoute } from "../middlewares/auth.js";

const facilitiesRoutes = express.Router();

facilitiesRoutes.use(protectRoute);

facilitiesRoutes.get("/", getSkill);
facilitiesRoutes.get("/:id", isAdministrator, getSkillById);
facilitiesRoutes.post(
  "/",
  isAdministrator,
  validate(createSkillValidator),
  createSkill
);
facilitiesRoutes.put(
  "/:id",
  isAdministrator,
  validate(updateSkillValidator),
  updateSkill
);
facilitiesRoutes.delete("/:id", isAdministrator, deleteSkill);

export default facilitiesRoutes;
