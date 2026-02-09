import prisma from "../config/prismaClient.js";
import ApiError from "../utils/ApiError.js";

// Helper: Convert Prisma output to MongoDB-style
const transformSkill = (Skill) => ({
  _id: Skill.id,
  Name: Skill.Name,
  Status: Skill.Status,
  createdAt: Skill.createdAt,
  updatedAt: Skill.updatedAt,
});

// GET ALL FACILITIES
export const getSkill = async (req, res, next) => {
  try {
    const { keyword, limit } = req.query;

    let where = {};

    if (keyword) {
      where.Name = { contains: keyword, mode: "insensitive" };
    }

    const facilities = await prisma.skill.findMany({
      where,
      orderBy: { Name: "asc" },
      take: limit ? Number(limit) : undefined,
    });

    res.status(200).json(facilities.map(transformSkill));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

// GET Skill BY ID
export const getSkillById = async (req, res, next) => {
  try {
    const Skill = await prisma.skill.findUnique({
      where: { id: req.params.id },
    });

    if (!Skill) return next(new ApiError(404, "Skill not found"));

    res.status(200).json(transformSkill(Skill));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

// CREATE Skill
export const createSkill = async (req, res, next) => {
  try {
    const { Name, Status } = req.body;

    const newSkill = await prisma.skill.create({
      data: { Name, Status },
    });

    res.status(201).json(transformSkill(newSkill));
  } catch (error) {
    next(new ApiError(400, error.message));
  }
};

// UPDATE Skill
export const updateSkill = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Clone request body
    let updateData = { ...req.body };

    // ❌ Remove fields Prisma cannot update
    delete updateData.id;
    delete updateData._id;
    delete updateData.createdAt;
    delete updateData.updatedAt;
    delete updateData.CreatedBy; // if exists

    const updatedSkill = await prisma.skill.update({
      where: { id },
      data: updateData,
    });

    res.status(200).json(transformSkill(updatedSkill));
  } catch (error) {
    if (error.code === "P2025") {
      return next(new ApiError(404, "Skill not found"));
    }
    next(new ApiError(400, error.message));
  }
};

// DELETE Skill
export const deleteSkill = async (req, res, next) => {
  try {
    await prisma.skill.delete({ where: { id: req.params.id } });

    res.status(200).json({ message: "Skill deleted successfully" });
  } catch (error) {
    if (error.code === "P2025") {
      return next(new ApiError(404, "Skill not found"));
    }
    next(new ApiError(500, error.message));
  }
};
