exports.usersGet = async (req, res) => {
    const prisma = require("../app");
    const users = await prisma.user.findMany({
        orderBy: { name: {
            sort: "asc"
        }}
    });
    res.json(users);
}