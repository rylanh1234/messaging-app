const { prisma } = require("./lib/prisma.js");
async function main() {
  // Create two new users
  const userA = await prisma.user.create({
    data: {
      name: "Alice",
      email: "alice@prisma.io",
      password: "alicepassword1"  
    }
  });
  console.log("Created user:", userA);
  const userB = await prisma.user.create({
    data: {
      name: "Bob",
      email: "bob@prisma.io",
      password: "bobpassword1"  
    }
  });
  console.log("Created user:", userB);
  // Fetch all users
  const allUsers = await prisma.user.findMany();
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });