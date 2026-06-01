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
    // check if conversation already exists
    const existingConvo = await prisma.conversation.findFirst({
        where: {
            OR: [
                {
                    participantId: 1,
                    partnerId: username.id
                },
                {
                    participantId: username.id,
                    partnerId: 1
                }
            ]
        },
        include: {
            participant: true,
            partner: true
        }
    })
    if (!existingConvo) {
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
            },
            include: {
                partner: true
            }
        })
        return res.json({ existed: false, conversation });
    }
    res.json({ existed: true, conversation: existingConvo });
}

exports.conversationGet = async (req, res) => {
    const prisma = require("../app");
    const { username } = req.params;
    const usernameUser = await prisma.user.findUnique({
        where: { username: username }
    })
    const conversation = await prisma.conversation.findFirst({
        where: {
            OR: [
                {
                    participantId: 1,
                    partnerId: usernameUser.id
                },
                {
                    participantId: usernameUser.id,
                    partnerId: 1
                }
            ]
        },
        include: {
            participant: true,
            partner: true,
            messages: true
        }
    })
    res.json(conversation);
}