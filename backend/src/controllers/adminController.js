const prisma = require("../config/prisma");

const getAllUsers = async (req, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  res.json({
    success: true,
    users,
  });
};

const getAllTasks = async (req, res) => {
  const tasks = await prisma.task.findMany();

  res.json({
    success: true,
    tasks,
  });
};

module.exports = {
  getAllUsers,
  getAllTasks,
};
