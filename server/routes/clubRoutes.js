const router = require("express").Router();
const auth = require("../Middleware/authMiddleware");
const upload = require("../Middleware/uploadMiddleware");
const {
  createClub,
  getClubs,
  getClub,
  updateClub,
  deleteClub,
} = require("../controller/clubController");

router.get("/", getClubs);
router.get("/:id", getClub);
router.post("/", auth, upload.single("logo"), createClub);
router.put("/:id", auth, upload.single("logo"), updateClub);
router.delete("/:id", auth, deleteClub);

module.exports = router;
