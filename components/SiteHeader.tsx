'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  Bell,
  BellOff,
  Menu,
  Plus,
  Search,
  ShoppingBag,
  Volume2,
  VolumeOff,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { LanguageChips, LanguagePicker } from './LanguagePicker';
import { NAV_LINKS, formatPrice } from '@/lib/data';
import { useCatalog } from '@/lib/catalog';
import { useCart } from '@/lib/cart';
import { useSound } from '@/lib/sound';

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { addItem, quantityOf } = useCart();
  const { products } = useCatalog();
  const { ring } = useSound();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const q = query.trim().toLowerCase();
  const results = q
    ? products
        .filter((p) =>
          `${p.name} ${p.type} ${p.category}`.toLowerCase().includes(q),
        )
        .slice(0, 5)
    : products.slice(0, 4);

  useEffect(() => inputRef.current?.focus(), []);

  return (
    <div className='search-panel' role='dialog' aria-label='Search'>
      <div className='container-wide'>
        <form
          className='search-field'
          onSubmit={(event) => {
            event.preventDefault();
            router.push(
              q ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop',
            );
            onClose();
          }}
        >
          <Search size={20} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search garlands, pooja flowers, weddings…'
            aria-label='Search flowers'
          />
          <button
            type='button'
            className='icon-link'
            onClick={onClose}
            aria-label='Close search'
          >
            <X size={19} />
          </button>
        </form>
        <p className='search-label'>
          {q
            ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
            : 'Popular right now'}
        </p>
        <div className='search-results'>
          {results.map((product) => (
            <div className='search-result' key={product.id}>
              <Image
                src={product.image}
                alt=''
                width={120}
                height={140}
                sizes='56px'
              />
              <Link
                href={`/shop?q=${encodeURIComponent(product.name)}`}
                onClick={onClose}
              >
                <span className='product-type'>{product.type}</span>
                <strong>{product.name}</strong>
              </Link>
              <span className='search-price'>{formatPrice(product.price)}</span>
              <button
                className='search-add'
                onClick={() => {
                  addItem(product.id);
                  ring('chime');
                }}
                aria-label={`Add ${product.name} to cart`}
              >
                <Plus size={14} />{' '}
                <span>
                  {quantityOf(product.id)
                    ? `In cart · ${quantityOf(product.id)}`
                    : 'Add'}
                </span>
              </button>
            </div>
          ))}
          {q && results.length === 0 && (
            <p className='search-empty'>
              Nothing matches “{query}”. Try “jasmine”, “wedding” or “pooja”.
            </p>
          )}
        </div>
        {q && results.length > 0 && (
          <button
            className='text-link'
            onClick={() => {
              router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
              onClose();
            }}
          >
            See all results in the shop <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const sound = useSound();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close panels on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, searchOpen]);

  const isActive = (href: string) =>
    href === '/shop'
      ? pathname === '/shop'
      : !href.includes('?') && pathname.startsWith(href);

  return (
    <header className='site-header'>
      <div className='header-left'>
        <button
          className='menu-toggle'
          onClick={() => {
            setMenuOpen(!menuOpen);
            setSearchOpen(false);
          }}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
          <span>Menu</span>
        </button>
        <nav className='desktop-nav' aria-label='Primary'>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? 'active' : ''}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <BrandMark />

      <div className='header-actions'>
        <LanguagePicker />
        <button
          className={`header-icon sound-bell ${sound.on ? 'is-on' : ''}`}
          data-sound-control
          onClick={sound.toggle}
          aria-label={
            sound.on ? 'Turn temple sound off' : 'Turn temple sound on'
          }
          aria-pressed={sound.on}
          title={sound.on ? 'Temple sound on' : 'Temple sound off'}
        >
          {sound.on ? <Volume2 size={18} /> : <VolumeOff size={18} />}
        </button>
        <button
          className='header-icon'
          onClick={() => {
            setSearchOpen(!searchOpen);
            setMenuOpen(false);
          }}
          aria-label='Search'
          aria-expanded={searchOpen}
        >
          <Search size={18} />
        </button>
        <Link
          href='/cart'
          className={`header-icon cart-icon ${pathname === '/cart' ? 'active' : ''}`}
          aria-label={`Cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
        >
          <ShoppingBag size={18} />
          {itemCount > 0 && <b>{itemCount > 99 ? '99+' : itemCount}</b>}
        </Link>
        <Link href='/enquiry' className='header-enquire'>
          Enquire <ArrowRight size={14} />
        </Link>
      </div>

      {menuOpen && (
        <nav className='mobile-nav' aria-label='Menu'>
          <div className='container-wide'>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label} <ArrowRight size={15} />
              </Link>
            ))}
            <Link href='/#story' onClick={() => setMenuOpen(false)}>
              About Us <ArrowRight size={15} />
            </Link>
            <Link href='/cart' onClick={() => setMenuOpen(false)}>
              Your cart {itemCount > 0 ? `(${itemCount})` : ''}{' '}
              <ArrowRight size={15} />
            </Link>
            <div className='mobile-nav-language'>
              <span>Language</span>
              <LanguageChips />
            </div>
            <Link
              href='/enquiry'
              className='mobile-nav-cta'
              onClick={() => setMenuOpen(false)}
            >
              Make an enquiry <ArrowRight size={15} />
            </Link>
          </div>
        </nav>
      )}
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
      {(menuOpen || searchOpen) && (
        <button
          className='header-scrim'
          aria-label='Close'
          tabIndex={-1}
          onClick={() => {
            setMenuOpen(false);
            setSearchOpen(false);
          }}
        />
      )}
    </header>
  );
}
