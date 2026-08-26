import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const IMAGES: Record<string, string> = {
  "toyota-hilux-double-cab": "/images/fleet/hilux.jpg",
  "toyota-fortuner": "/images/fleet/fortuner.jpg",
  "suzuki-swift": "/images/fleet/swift.jpg",
  "toyota-quantum-14-seater": "/images/fleet/quantum.jpg",
  "toyota-land-cruiser-prado": "/images/fleet/prado.jpg",
  "honda-fit": "/images/fleet/fit.jpg",
  "toyota-corolla": "/images/fleet/corolla.jpg",
  "nissan-navara": "/images/fleet/navara.jpg",
  "mercedes-vito": "/images/fleet/vito.jpg",
  "toyota-rav4": "/images/fleet/rav4.jpg",
};

async function main() {
  for (const [slug, image] of Object.entries(IMAGES)) {
    const result = await prisma.vehicle.updateMany({ where: { slug }, data: { image } });
    console.log(slug, result.count ? "updated" : "missing");
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
