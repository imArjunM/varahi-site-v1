'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ColumbusSection } from './ColumbusSection';
import { InstagramIcon } from './icons';
import { ProductGrid } from './ProductGrid';
import { DiyaRow, HangingBell, KolamDivider, Lotus } from './temple';
import {
  DEVOTION_PHOTO,
  IMAGES,
  SOCIAL_PHOTOS,
  SOCIALS,
  collections,
  festivalDate,
  heroSlides,
  pad2,
  values,
} from '@/lib/data';
import { useCatalog } from '@/lib/catalog';
import { festivalEnquiryHref, useUpcomingFestivals } from '@/lib/festivals';

const instagram = SOCIALS.find((social) => social.id === 'instagram')!;

const ritualWords = [
  'Malli for the deity',
  'Marigold torans',
  'Tulsi malai',
  'Lotus offerings',
  'Archana flowers',
  'Kalyana maalai',
  'Festival alankaram',
  'Daily pooja',
];

function TempleTicker() {
  const row = (hidden: boolean) => (
    <div className='ticker-row' aria-hidden={hidden || undefined}>
      {ritualWords.map((word) => (
        <span key={word}>
          {word}
          <Lotus size={22} />
        </span>
      ))}
    </div>
  );
  return (
    <div className='temple-ticker'>
      <div className='ticker-track'>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback(
    (index: number) =>
      setSlide((index + heroSlides.length) % heroSlides.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % heroSlides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [paused, slide]);

  const active = heroSlides[slide];

  return (
    <section
      className='hero-section'
      aria-roledescription='carousel'
      aria-label='Varahi Flowers highlights'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((item, index) => (
        <div
          key={item.caption}
          className={`hero-image ${index === slide ? 'is-active' : ''}`}
          aria-hidden='true'
        >
          <Image
            src={item.image}
            alt=''
            fill
            priority={index === 0}
            sizes='100vw'
          />
        </div>
      ))}
      <div className='hero-overlay' />
      <div className='hero-lamp-glow' aria-hidden='true' />
      <HangingBell className='hero-bell' />
      <div className='hero-inner container-wide'>
        <div className='hero-content' key={slide} aria-live='polite'>
          <p className='hero-kicker'>
            {active.eyebrow.map((item, index) => (
              <span key={item}>
                {index > 0 && <b>·</b>}
                {item}
              </span>
            ))}
          </p>
          <h1>
            {active.titleLine}
            <em>{active.titleEm}</em>
          </h1>
          <p className='hero-copy'>{active.copy}</p>
          <div className='hero-actions'>
            <Link className='button button-ivory' href='/shop'>
              Explore collection <ArrowDown size={15} />
            </Link>
            <Link className='text-link light' href='/enquiry'>
              Custom enquiry <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
      <div className='hero-bar container-wide'>
        <div className='hero-controls'>
          <button onClick={() => go(slide - 1)} aria-label='Previous slide'>
            <ChevronLeft size={17} />
          </button>
          <div className='hero-dots'>
            {heroSlides.map((item, index) => (
              <button
                key={item.caption}
                className={index === slide ? 'active' : ''}
                onClick={() => go(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === slide}
              />
            ))}
          </div>
          <button onClick={() => go(slide + 1)} aria-label='Next slide'>
            <ChevronRight size={17} />
          </button>
        </div>
        <div className='hero-caption'>
          <span>{pad2(slide + 1)}</span>
          <span className='caption-line' />
          <span className='caption-text'>{active.caption}</span>
        </div>
      </div>
    </section>
  );
}

/**
 * The landing page. `hero` replaces the photo hero — the main page (/) passes
 * the advertisement banner board here; /home-banners keeps the photo hero.
 */
export function HomePage({ hero }: { hero?: React.ReactNode } = {}) {
  const [activeCollection, setActiveCollection] = useState(0);
  const { shelves } = useCatalog();
  const shelfRows = [
    {
      id: 'new-arrivals',
      kicker: 'Just in',
      title: 'New',
      em: 'arrivals',
      href: '/shop?sort=newest',
      products: shelves.newArrivals,
    },
    {
      id: 'featured-products',
      kicker: 'Our pick',
      title: 'Featured',
      em: 'flowers',
      href: '/shop',
      products: shelves.featured,
    },
    {
      id: 'recommended',
      kicker: 'You may also love',
      title: 'Recommended',
      em: 'for you',
      href: '/shop',
      products: shelves.recommended,
    },
  ];
  const { list: upcoming, mounted } = useUpcomingFestivals(3);

  return (
    <>
      {hero ?? <Hero />}
      <TempleTicker />

      <section className='intro-section container-wide'>
        <div className='section-index'>
          01 <span />
        </div>
        <div className='intro-copy'>
          <p className='kicker ornate'>The Varahi way</p>
          <h2>
            Flowers are not
            <br />
            <em>just decoration.</em>
          </h2>
        </div>
        <div className='intro-body'>
          <DiyaRow count={5} size={34} />
          <p>
            They mark beginnings, carry prayers, and make an ordinary room feel
            like a celebration. We make each arrangement with the same care we
            would bring to our own homes.
          </p>
         
        </div>
      </section>

      <section className='collection-section' id='collections'>
        {/* <KolamDivider className='section-kolam' /> */}
        <div className='container-wide section-heading'>
          <div>
            <p className='kicker ornate'>Made to be remembered</p>
            <h2>
              Shop by <em>collection</em>
            </h2>
          </div>
          <div className='section-note'>
            Rooted in South Indian tradition.
            <br />
            Arranged for your now.
          </div>
        </div>
        <div className='collection-grid container-wide'>
          {collections.map((collection, index) => (
            <Link
              href={collection.href}
              key={collection.eyebrow}
              className={`collection-card ${index === activeCollection ? 'is-active' : ''} ${collection.tone}`}
              onMouseEnter={() => setActiveCollection(index)}
              onFocus={() => setActiveCollection(index)}
            >
              <div
                className='collection-image'
                style={{ backgroundImage: `url(${collection.image})` }}
              />
              <div className='collection-shade' />
              <div className='collection-meta'>
                <p>{collection.eyebrow}</p>
                <h3>
                  {collection.name.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h3>
                <span className='collection-detail'>
                  {collection.detail} <ArrowRight size={14} />
                </span>
              </div>
              <span className='card-number'>{pad2(index + 1)}</span>
            </Link>
          ))}
        </div>
        <div className='collection-footer container-wide'>
          <span>
            Also discover <strong>fresh flowers</strong> &amp;{' '}
            <strong>custom arrangements</strong>
          </span>
          <Link className='text-link' href='/shop'>
            View all collections <ArrowRight size={15} />
          </Link>
        </div>
        <KolamDivider className='section-kolam' />
      </section>

      <section
        className='shelves-section container-wide'
        id='featured'
        aria-label='Shop highlights'
      >
        {shelfRows.map(
          (row) =>
            row.products.length > 0 && (
              <div className='shelf' key={row.id} id={row.id}>
                <div className='shelf-head'>
                  <div>
                    <p className='kicker ornate'>{row.kicker}</p>
                    <h2 className='shelf-title'>
                      {row.title} <em>{row.em}</em>
                    </h2>
                  </div>
                  <Link className='text-link' href={row.href}>
                    View all <ArrowRight size={14} />
                  </Link>
                </div>
                <ProductGrid
                  className='product-grid shelf-grid'
                  products={row.products}
                  sizes='(max-width: 760px) 46vw, (max-width: 1024px) 50vw, 25vw'
                />
              </div>
            ),
        )}
      </section>

      <section className='pooja-section' id='pooja'>
        <div
          className='pooja-leaf'
          // style={{ backgroundImage: `url(${IMAGES.garlands})` }}
        />
        <div className='pooja-copy'>
          <p className='kicker'>02 · Daily devotion</p>
          <h2>
            For altars,
            <br />
            <em>and everyday rituals.</em>
          </h2>
          <p>
            Small gestures hold a lot of meaning. Explore our selection of fresh
            pooja flowers, offering sets, and devotional essentials for the
            moments that bring you back to what matters.
          </p>
          <Link className='text-link' href='/shop?category=Pooja'>
            Explore pooja essentials <ArrowRight size={15} />
          </Link>
        </div>
        <div className='pooja-image'>
          <Image
            src={DEVOTION_PHOTO}
            alt='A home altar with a lit brass lamp, roses, marigolds and offerings'
            fill
            sizes='(max-width: 900px) 100vw, 33vw'
          />
        </div>
        <div className='pooja-stat'>
          <span>Always fresh</span>
          <strong>03</strong>
          <span>
            days, from harvest
            <br />
            to your home
          </span>
        </div>
      </section>

      <ColumbusSection />

      <section className='festival-section' id='festivals'>
        {/* <KolamDivider className='section-kolam' /> */}
        <div className='container-wide festival-top'>
          <div>
            <p className='kicker ornate'>A living calendar</p>
            <h2>
              Mark the <em>moment.</em>
            </h2>
          </div>
          <div className='festival-top-aside'>
            {/* <p>
              From harvest festivals to the quiet rhythm of a daily puja,
              flowers help us keep time in the most beautiful way.
            </p> */}
            <Link className='text-link' href='/festivals'>
              View the full calendar <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <div className='festival-grid container-wide'>
          {upcoming.map((festival) => {
            const date = festivalDate(festival.date);
            return (
              <article
                className={`festival-card ${mounted ? '' : 'is-pending'}`}
                key={festival.name}
              >
                <div className='festival-date'>
                  <span>{date.monthShort}</span>
                  <strong>{pad2(date.day)}</strong>
                </div>
                <div>
                  <h3>{festival.name}</h3>
                  <p>{festival.copy}</p>
                  <Link
                    className='text-link'
                    href={festivalEnquiryHref(festival)}
                  >
                    Plan your flowers <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <div
          className='festival-image container-wide'
          style={{ backgroundImage: `url(${IMAGES.celebration})` }}
        >
          <div>
            <p className='kicker'>The festival journal</p>
            <h3>
              Seasonal flowers,
              <br />
              <em>thoughtfully gathered.</em>
            </h3>
            <Link className='button button-ivory' href='/festivals'>
              Explore the festival calendar <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className='story-section container-wide' id='story'>
        <div className='story-label'>
          <span className='section-index'>
            03 <span />
          </span>
          <p className='kicker'>Our journey · Established 2026</p>
        </div>
        <div className='story-content'>
          <h2>
            Six friends.
            <em>One vision.</em>
            <br />A tradition that connects us.
          </h2>
          <p>
            What began as a shared dream in Farmington has grown into a
            destination for devotion, tradition, and celebration. We’re building
            a little more room for the rituals that make a place feel like home.
          </p>
          <div className='story-stats'>
            <div>
              <strong>
                500<span>+</span>
              </strong>
              <span>
                Active & regular
                <br />
                customers
              </span>
            </div>
            <div>
              <strong>2</strong>
              <span>
                Prominent temple
                <br />
                relationships
              </span>
            </div>
            <div>
              <strong>01</strong>
              <span>
                Growing community
                <br />
                across the USA
              </span>
            </div>
          </div>
          <a className='text-link' href='#contact'>
            Find us <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <section className='values-section'>
        {/* <KolamDivider className='section-kolam' /> */}
        <div className='container-wide values-layout'>
          <div>
            <p className='kicker ornate'>Why Varahi</p>
            <h2>
              Tradition,
              <br />
              <em>with intention.</em>
            </h2>
          </div>
          <div className='values-list'>
            {values.map(([title, copy], index) => (
              <div className='value-row' key={title}>
                <span>{pad2(index + 1)}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <ArrowRight size={16} />
              </div>
            ))}
          </div>
        </div>
        <div className='temple-frieze container-wide' aria-hidden='true' />
      </section>

      {/* <section className='craft-section' id='weddings'>
        <div
          className='craft-image'
          style={{ backgroundImage: `url(${IMAGES.wedding})` }}
          role='img'
          aria-label='Rose and jasmine wedding garlands'
        />
        <div className='craft-copy'>
          <p className='kicker'>04 · The art of the garland</p>
          <h2>
            Made with tradition.
            <br />
            <em>Crafted with devotion.</em>
          </h2>
          <p>
            Every garland tells a story. Carefully selected flowers, traditional
            craftsmanship, and attention to every detail come together to create
            something meaningful.
          </p>
          <Link
            className='button button-burgundy'
            href='/shop?category=Wedding'
          >
            Discover our garlands <ArrowRight size={15} />
          </Link>
          <span className='vertical-note'>
            From our hands to your celebrations <span />
          </span>
        </div>
      </section> */}

      <section className='social-section' id='social'>
        {/* <div className='temple-frieze' aria-hidden='true' /> */}
        <div className='container-wide social-top'>
          <div>
            <p className='kicker ornate'>From our garden to your feed</p>
            <h2>
              Follow the <em>petals.</em>
            </h2>
          </div>
          <a
            className='text-link'
            href={instagram.href}
            target='_blank'
            rel='noreferrer'
          >
            <InstagramIcon /> {instagram.handle} <ArrowRight size={15} />
          </a>
        </div>
        <div className='social-grid container-wide'>
          {SOCIAL_PHOTOS.map((photo, index) => (
            <a
              key={photo.src}
              href={instagram.href}
              target='_blank'
              rel='noreferrer'
              aria-label={`Varahi Flowers on Instagram: ${photo.alt}`}
              className={`social-tile ${index % 2 === 0 ? 'is-tall' : ''}`}
            >
              <Image src={photo.src} alt='' fill sizes='(max-width: 760px) 42vw, 15vw' />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
