import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/lib/constants";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
  ZimbabweFlag,
} from "./Icons";

const QUICK = [
  { href: "/", label: "Home" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const SERVICE = [
  { href: "/faq", label: "FAQ" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/rental-policy", label: "Rental Policy" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/kumusha-logo.png" alt={`${COMPANY.name} logo`} width={240} height={160} className="h-16 w-auto object-contain sm:h-[4.5rem]" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            Kumusha Drive hires sleek mid-SUVs and executive sedans for Zimbabweans in the diaspora and corporate
            travellers. Touch down, collect the keys, drive home in style.
          </p>
          <div className="mt-5 flex gap-3">
            <a className="rounded-full border border-white/20 p-2 hover:border-gold hover:text-gold" href="https://facebook.com" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a className="rounded-full border border-white/20 p-2 hover:border-gold hover:text-gold" href="https://instagram.com" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a
              className="rounded-full border border-white/20 p-2 hover:border-gold hover:text-gold"
              href={`https://wa.me/263781234567`}
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-[0.16em] text-gold">QUICK LINKS</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {QUICK.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold-light">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-[0.16em] text-gold">CUSTOMER SERVICE</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {SERVICE.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold-light">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-[0.16em] text-gold">CONTACT US</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2">
              <PhoneIcon className="mt-0.5 h-4 w-4 text-gold" />
              <span>
                {COMPANY.phone}
                <br />
                {COMPANY.phoneAlt}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MailIcon className="mt-0.5 h-4 w-4 text-gold" />
              {COMPANY.email}
            </li>
            <li className="flex items-start gap-2">
              <PinIcon className="mt-0.5 h-4 w-4 text-gold" />
              {COMPANY.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-white/70 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Kumusha Drive. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            Proudly Zimbabwean
            <ZimbabweFlag />
          </p>
        </div>
      </div>
    </footer>
  );
}
