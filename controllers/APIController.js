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
    if (!usernameUser) {
        return res.json(usernameUser);
    }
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
            messages: {
                include: {
                    author: true
                }
            }
        }
    })
    res.json(conversation);
}

exports.sendMessage = async (req, res) => {
    const prisma = require("../app");
    const { conversationId } = req.params;
    const message = await prisma.conversation.update({
        where: { id: Number(conversationId) },
        data: {
            messages: {
                create: [{
                    author: {
                        connect: { id: req.body.authorId }
                    },
                    content: req.body.messageText,
                    createdAt: Date()
                }]
            }
        }
    })
    res.json(message);
}

exports.getAllConversations = async (req, res) => {
    const prisma = require("../app");
    const { userId } = req.params;
    const conversations = await prisma.conversation.findMany({
        where: {
            OR: [
                {
                    participantId: Number(userId),
                },
                {
                    partnerId: Number(userId)
                }
            ]
        },
        include: {
            participant: true,
            partner: true,
            messages: {
                include: {
                    author: true
                },
                orderBy: { createdAt: {
                    sort: "asc"
                }}
            }
        }
    })
    res.json(conversations);
}

exports.defaultImagesGet = async (req, res) => {
    const prisma = require("../app");
    const images = await prisma.defaultImages.findMany();
    res.json(images);
}

exports.imagePatch = async (req, res) => {
    const prisma = require("../app");
    const { userId } = req.params;
    const image = await prisma.user.update({
        where: { id: Number(userId) },
        data: {
            imageUrl: req.body.imageUrl
        }
    })
    res.json(image);
}

exports.aboutPatch = async (req, res) => {
    const prisma = require("../app");
    const { userId } = req.params;
    const about = await prisma.user.update({
        where: { id: Number(userId) },
        data: {
            about: req.body.about
        }
    })
    res.json(about);
}

const { body, validationResult, matchedData } = require("express-validator");
const bcrypt = require("bcryptjs");
const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters.";
const emailErr = "must be a valid email.";
const pwLengthErr = "must be between 6 and 30 characters.";

const validateUser = [
        //.trim(), .escape(), and .normalizeEmail() to sanitize
        body("userName").trim().escape()
        .isAlpha().withMessage(`Name ${alphaErr}`)
        .isLength({ min: 1, max: 10 }).withMessage(`Name ${lengthErr}`),
        body("email").isEmail().normalizeEmail().withMessage(`Email ${emailErr}`),
        body("password").trim().escape()
        .isLength({ min: 6, max: 30 }).withMessage(`Password ${pwLengthErr}`),
];

exports.signup = [
    validateUser,
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.json(errors.array());
        }
    
        const { userName, email, password } = matchedData(req);
        const prisma = require("../app");
        const hashedPassword = await bcrypt.hash(password, 10);

        const defaultImages = await prisma.defaultImages.findMany();
        const defaultImage = defaultImages[Math.floor(Math.random()*defaultImages.length)];
        const user = await prisma.user.create({
            data: {
                name: userName,
                email: email,
                password: hashedPassword,
                username: userName.toLowerCase().replace(/\s/g, "-"),
                imageUrl: defaultImage.imageUrl,
                about: "Hi, I am " + userName + "."
            }
        })
        res.json(user);
    }
];

// placeholder until authorization is setup
exports.tempUserGet = async (req, res) => {
    const prisma = require("../app");
    const user = await prisma.user.findUnique({ where: { id: 1 } });
    res.json(user);
}