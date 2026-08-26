import { mkdirSync } from "fs";
import { join } from "path";
import sharp from "sharp";

const UA = "KumushaDrive/1.0 (https://kumushadrive.co.zw; fleet catalog images)";
const OUT = join(process.cwd(), "public", "images", "fleet");

const FILES: Record<string, string> = {
  hilux: "2018_Toyota_HiLux_(GUN126R_MY19)_SR5_4x4_Double_Cab_(2018-10-19)_01.jpg",
  fortuner: "2018 Toyota Fortuner (KUN160R) Crusade wagon (2018-09-28) 01.jpg",
  swift: "2017 Suzuki Swift (AZ) GLX Turbo 5-door hatchback (2017-07-15) 01.jpg",
  quantum: "Toyota Hiace 3.0 Commuter 2018.jpg",
  prado: "2018 Toyota Land Cruiser Prado (GDJ150R) VX 4WD wagon (2018-06-05) 01.jpg",
  fit: "2018_Honda_Jazz_(GK5_MY18)_VTi-S_hatchback_(2018-08-06)_01.jpg",
  corolla: "2018_Toyota_Corolla_(MZEA12R)_Ascent_Sport_hatchback_(2018-10-01)_02.jpg",
  navara: "2015 Nissan NP300 Navara (D23) ST 4-door utility (17963770908).jpg",
  vito: "2015 Mercedes-Benz Vito 116 Bluetec 2.1 Front.jpg",
  rav4: "2019 Toyota RAV4 XLE AWD front red 3.20.19.jpg",
};

const FALLBACKS: Record<string, string[]> = {
  fortuner: [
    "2018 Toyota Fortuner (KUN160R) Crusade wagon (2018-09-28) 02.jpg",
    "2018_Toyota_Fortuner_2.4_VRZ_4x2_wagon_(GUN165R;_02-18-2019),_South_Tangerang.jpg",
  ],
  swift: [
    "2018 Suzuki Swift (AZ) GLX Turbo 5-door hatchback (2018-02-20) 01.jpg",
    "2017 Suzuki Swift (AZ) GLX Turbo 5-door hatchback (2017-07-15) 02.jpg",
  ],
  prado: [
    "2018 Toyota Land Cruiser Prado (GDJ150R) GXL wagon (2018-08-06) 01.jpg",
    "2018 Toyota Land Cruiser Prado (GDJ150R) VX 4WD wagon (2018-07-19) 02.jpg",
  ],
  navara: [
    "2015 Nissan NP300 Navara (D23) ST 4-door utility (17841084089).jpg",
    "NissanNP300Navara(D23)4-doorutility.jpg",
  ],
  vito: ["Mercedes-Benz Vito 114 CDI (W447) en Valencia 01.jpg"],
  rav4: [
    "2019 Toyota RAV4 LE 2.5L front 4.14.19.jpg",
    "2019_Toyota_RAV4_Excel_HEV_CVT_2.5_Front.jpg",
  ],
  quantum: ["2019_Toyota_HiAce_Commuter.jpg", "TOYOTA HIACE COMMUTER (H200) China (3).jpg"],
  fit: ["2018 Honda Jazz (GK5 MY18) VTi-S hatchback (2018-08-06) 01.jpg"],
};

async function fetchFile(filename: string) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}`;
  const res = await fetch(url, { headers: { "User-Agent": UA }, redirect: "follow" });
  if (!res.ok) throw new Error(`${res.status} ${filename}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 20_000) throw new Error(`too small ${filename} (${buf.length})`);
  return buf;
}

async function save(key: string, buf: Buffer) {
  const out = join(OUT, `${key}.jpg`);
  await sharp(buf).rotate().resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 78 }).toFile(out);
  console.log("saved", key, buf.length);
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  for (const [key, primary] of Object.entries(FILES)) {
    const candidates = [primary, ...(FALLBACKS[key] ?? [])];
    let ok = false;
    for (const name of candidates) {
      try {
        const buf = await fetchFile(name);
        await save(key, buf);
        ok = true;
        break;
      } catch (err) {
        console.warn("miss", key, name, (err as Error).message);
      }
    }
    if (!ok) console.error("FAILED", key);
  }
}

main();
