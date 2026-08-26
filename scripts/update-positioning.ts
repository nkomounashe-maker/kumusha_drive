import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.location.updateMany({
    where: { name: "Harare Airport" },
    data: { name: "RG Mugabe International Airport" },
  });

  await prisma.location.upsert({
    where: { name: "Joshua Mqabuko Nkomo International Airport" },
    update: { city: "Bulawayo" },
    create: { name: "Joshua Mqabuko Nkomo International Airport", city: "Bulawayo" },
  });

  await prisma.vehicle.updateMany({ data: { featured: false } });
  await prisma.vehicle.updateMany({
    where: {
      slug: { in: ["toyota-fortuner", "toyota-rav4", "toyota-corolla", "toyota-land-cruiser-prado"] },
    },
    data: { featured: true },
  });
  await prisma.vehicle.update({
    where: { slug: "toyota-corolla" },
    data: {
      category: "sedan",
      featured: true,
      description:
        "A refined executive sedan for airport arrivals and corporate city travel. Quiet cabin and proven reliability.",
    },
  });
  await prisma.vehicle.update({
    where: { slug: "toyota-fortuner" },
    data: {
      description:
        "A comfortable 7-seater mid-SUV for families flying home. Highway-smooth from RG Mugabe to Harare or Vic Falls.",
    },
  });
  await prisma.vehicle.update({
    where: { slug: "toyota-rav4" },
    data: {
      description:
        "A sleek mid-SUV for couples and small families flying home. Comfortable on tar and easy on the highway.",
    },
  });
  await prisma.vehicle.update({
    where: { slug: "toyota-land-cruiser-prado" },
    data: {
      description:
        "Premium 4×4 comfort for executives and family highway trips. High clearance, strong air-con, and room for seven.",
    },
  });

  console.log("positioning data updated");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
