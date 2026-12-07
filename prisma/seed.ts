import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.ticketMessage.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.vehicleApplication.deleteMany();
  await prisma.vehicle.deleteMany();
  await prisma.owner.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.location.deleteMany();
  await prisma.adminUser.deleteMany();

  await prisma.location.createMany({
    data: [
      { name: "Harare CBD", city: "Harare" },
      { name: "RG Mugabe International Airport", city: "Harare" },
      { name: "Joshua Mqabuko Nkomo International Airport", city: "Bulawayo" },
      { name: "Bulawayo", city: "Bulawayo" },
      { name: "Victoria Falls", city: "Victoria Falls" },
      { name: "Mutare", city: "Mutare" },
    ],
  });

  await prisma.vehicle.createMany({
    data: [
      {
        name: "Toyota Hilux 2.8 GD-6",
        slug: "toyota-hilux-double-cab",
        category: "pickup",
        transmission: "Automatic",
        fuel: "Diesel",
        seats: 5,
        dailyRateUsd: 85,
        featured: false,
        image: "/images/fleet/hilux.jpg",
        description:
          "The 2.8 GD-6 double cab — a growing 4×4 option for guests who need extra pull after we confirm the route.",
      },
      {
        name: "Toyota Fortuner",
        slug: "toyota-fortuner",
        category: "suv",
        transmission: "Automatic",
        fuel: "Diesel",
        seats: 7,
        dailyRateUsd: 95,
        featured: true,
        image: "/images/fleet/fortuner.jpg",
        description:
          "A comfortable 7-seater mid-SUV for families flying home. Highway-smooth from RG Mugabe to Harare or Vic Falls.",
      },
      {
        name: "Suzuki Swift",
        slug: "suzuki-swift",
        category: "hatchback",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        dailyRateUsd: 40,
        featured: false,
        image: "/images/fleet/swift.jpg",
        description:
          "Light on fuel and easy in traffic. A smart choice for Harare city driving and short business trips.",
      },
      {
        name: "Toyota Quantum (14 Seater)",
        slug: "toyota-quantum-14-seater",
        category: "minibus",
        transmission: "Manual",
        fuel: "Diesel",
        seats: 14,
        dailyRateUsd: 120,
        featured: false,
        image: "/images/fleet/quantum.jpg",
        description:
          "Move a team, a church group, or a wedding party. Reliable 14-seater Quantum with generous luggage space.",
      },
      {
        name: "Toyota Land Cruiser Prado",
        slug: "toyota-land-cruiser-prado",
        category: "suv",
        transmission: "Automatic",
        fuel: "Diesel",
        seats: 7,
        dailyRateUsd: 140,
        featured: true,
        image: "/images/fleet/prado.jpg",
        description:
          "Premium 4×4 comfort for executives and family highway trips. High clearance, strong air-con, and room for seven.",
      },
      {
        name: "Honda Fit",
        slug: "honda-fit",
        category: "hatchback",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        dailyRateUsd: 35,
        image: "/images/fleet/fit.jpg",
        description:
          "Compact, frugal, and easy to park. Ideal for first-time visitors staying in Harare or Bulawayo.",
      },
      {
        name: "Toyota Corolla",
        slug: "toyota-corolla",
        category: "sedan",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        dailyRateUsd: 45,
        featured: true,
        image: "/images/fleet/corolla.jpg",
        description:
          "A refined executive sedan for airport arrivals and corporate city travel. Quiet cabin and proven reliability.",
      },
      {
        name: "Nissan Navara",
        slug: "nissan-navara",
        category: "pickup",
        transmission: "Automatic",
        fuel: "Diesel",
        seats: 5,
        dailyRateUsd: 80,
        image: "/images/fleet/navara.jpg",
        description:
          "Double-cab bakkie for contractors and adventure travel. Strong diesel pull and a lined load bin.",
      },
      {
        name: "Mercedes-Benz Vito",
        slug: "mercedes-vito",
        category: "minibus",
        transmission: "Automatic",
        fuel: "Diesel",
        seats: 8,
        dailyRateUsd: 110,
        image: "/images/fleet/vito.jpg",
        description:
          "Executive 8-seater for lodge transfers and corporate travel. Automatic gearbox and generous boot space.",
      },
      {
        name: "Toyota RAV4",
        slug: "toyota-rav4",
        category: "suv",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        dailyRateUsd: 70,
        featured: true,
        image: "/images/fleet/rav4.jpg",
        description:
          "A sleek mid-SUV for couples and small families flying home. Comfortable on tar and easy on the highway.",
      },
    ],
  });

  const adminHash = await bcrypt.hash("KumushaAdmin2026!", 10);
  await prisma.adminUser.create({
    data: {
      email: "admin@kumushadrive.co.zw",
      passwordHash: adminHash,
      name: "Kumusha Admin",
    },
  });

  const customerHash = await bcrypt.hash("RenterDemo2026!", 10);
  await prisma.customer.create({
    data: {
      email: "renter@example.com",
      passwordHash: customerHash,
      name: "Tariro Moyo",
      phone: "+263 77 000 1111",
    },
  });

  const ownerHash = await bcrypt.hash("OwnerDemo2026!", 10);
  const owner = await prisma.owner.create({
    data: {
      email: "owner@example.com",
      passwordHash: ownerHash,
      name: "Blessing Ncube",
      phone: "+263 71 222 3333",
      city: "Harare",
    },
  });

  await prisma.vehicleApplication.create({
    data: {
      ownerId: owner.id,
      name: "Mazda CX-5",
      category: "suv",
      transmission: "Automatic",
      fuel: "Petrol",
      seats: 5,
      dailyRateUsd: 65,
      image: "/images/fleet/rav4.jpg",
      description:
        "Clean 2019 CX-5 kept in Borrowdale. Highway-ready for diaspora airport runs. Full service history available.",
      plateNumber: "AEF 4521",
      year: 2019,
      colour: "Silver",
      city: "Harare",
      status: "pending",
    },
  });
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
