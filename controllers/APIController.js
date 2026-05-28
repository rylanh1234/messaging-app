exports.usersGet = async (req, res) => {
    const prisma = require("../app");
    const users = await prisma.user.findMany({
        orderBy: { name: {
            sort: "asc"
        }}
    });
    res.json(users);
}

exports.newConversation = async (req, res) => {
    const prisma = require("../app");
    const username = await prisma.user.findUnique({
        where: { username: req.body.targetUsername }
    })
    if (!username) {
        return res.json(username);
    }
    const conversation = await prisma.conversation.create({
        data: {
            participant: {
                connect: { id: 1 }
            },
            partner: {
                connect: { id: username.id }
            },
            messages: {
                create: [{
                    author: {
                        connect: { id: 1 }
                    },
                    content: req.body.convoContent
                }]
            }
        }
    })
    res.json(conversation);
}