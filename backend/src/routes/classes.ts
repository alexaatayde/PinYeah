import { Router } from "express";

const router = Router();

const CLASS_DEFINITIONS = [
  { id: 1, name: "Class A", classKey: "A", mateWeight: "300g", mangoWeight: "200g" },
  { id: 2, name: "Class B", classKey: "B", mateWeight: "250g", mangoWeight: "350g" },
];

// GET /api/classes
router.get("/", (_req, res) => {
  res.json(CLASS_DEFINITIONS);
});

export default router;
