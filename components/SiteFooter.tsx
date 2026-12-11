import Link from 'next/link';
import { Diya, GopuramSkyline } from './temple';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SocialIcon } from './icons';
import { CONTACT, INFO_LINKS, LOCATIONS, SOCIALS } from '@/lib/data';

export function SiteFooter() {
  return (
    <footer className='site-footer' id='contact'>
      <GopuramSkyline />
      <div className='container-wide footer-top'>
        <div className='footer-brand'>
          <BrandMark light />
          <p>
            Flowers for the rituals
            <br />
            that make life beautiful.
          </p>
          
          <div className='footer-social' aria-label='Social media'>
            {SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target='_blank'
                rel='noreferrer'
                aria-label={`${social.label} ${social.handle}`}
                title={`${social.label} · ${social.handle}`}
              >
                <SocialIcon id={social.id} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className='footer-links'>
          <div>
            <p className='footer-label'>Explore</p>
            <Link href='/shop'>Shop all</Link>
            <Link href='/shop?category=Garlands'>Traditional garlands</Link>
            <Link href='/shop?category=Wedding'>Weddings & events</Link>
            <Link href='/shop?category=Pooja'>Pooja essentials</Link>
            <Link href='/festivals'>Festival calendar</Link>
            <Link href='/enquiry'>Wholesale & custom orders</Link>
          </div>

          <div>
            <p className='footer-label'>Information</p>
            {INFO_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className='footer-contact'>
            <p className='footer-label'>Locations</p>
            {LOCATIONS.map((location) => (
              <div key={location.place}>
                <span>{location.label}</span>
                <p>{location.place}</p>
              </div>
            ))}
          </div>

          <div className='footer-contact'>
            <p className='footer-label'>Get in touch</p>
            <div>
              <span>General enquiries</span>
              <a href={`mailto:${CONTACT.generalEmail}`}>
                {CONTACT.generalEmail}
              </a>
            </div>
            <div>
              <span>Order enquiries</span>
              <a href={`mailto:${CONTACT.ordersEmail}`}>
                {CONTACT.ordersEmail}
              </a>
            </div>
            <div>
              <span>Contact</span>
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </div>
      <div className='container-wide footer-bottom'>
        <span suppressHydrationWarning>© {new Date().getFullYear()} Varahi Flowers</span>
        {/* <span className='footer-devotion'>
          <Diya size={22} /> Made with devotion in Michigan
        </span> */}
        <nav className='footer-legal' aria-label='Legal'>
          <Link href='/privacy'>Privacy</Link>
          <i>·</i>
          <Link href='/terms'>Terms</Link>
          <i>·</i>
          <Link href='/sitemap'>Sitemap</Link>
        </nav>
      </div>
    </footer>
  );
}
