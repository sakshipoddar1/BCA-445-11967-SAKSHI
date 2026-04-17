import { PrismaClient, Role, StaffRole } from "@prisma/client";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting the seed process...");

  const superAdminEmail = process.env.SUPERADMIN_EMAIL;
  const superAdminPassword = process.env.SUPERADMIN_PASSWORD;

  if (!superAdminEmail || !superAdminPassword) {
    throw new Error(
      "❌ SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD must be set in your .env file.",
    );
  }

  // 1. Create a Default Store (HQ)
  // Simplified to match Schema: only 'name' and 'location'
  console.log("Creating HQ Store...");
  const hq = await prisma.store.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "Jewels HQ",
      location: "Rajgangpur, Odisha",
    },
  });
  console.log("✅ Store/HQ Verified");

  // 2. Check if SuperAdmin exists
  const existingUser = await prisma.user.findUnique({
    where: { email: superAdminEmail },
  });

  if (existingUser) {
    console.log("✅ SuperAdmin already exists. No action needed.");
    return;
  }

  // 3. Hash Password
  const hashedPassword = await bcrypt.hash(superAdminPassword, 10);

  // 4. Create the SuperAdmin User
  // Removed 'assignedStore' relation to match simplified schema
  await prisma.user.create({
    data: {
      email: superAdminEmail,
      fullName: "Admin",
      phone: "7848031309",
      password: hashedPassword,
      role: Role.STAFF,
      staffRole: StaffRole.SUPERADMIN,
      isVerified: true,
    },
  });

  console.log("✅ SuperAdmin account created successfully!");

  // 5. Optional: Create initial Categories and Collections
  console.log("Seeding Categories & Collections...");

  await prisma.category.upsert({
    where: { slug: "rings" },
    update: {},
    create: { name: "Rings", slug: "rings" },
  });

  await prisma.collection.upsert({
    where: { slug: "new-arrivals" },
    update: {},
    create: { name: "New Arrivals", slug: "new-arrivals" },
  });

  console.log("✅ Initial Categories/Collections seeded!");
}

main()
  .catch((e) => {
    console.error("❌ Seed Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
