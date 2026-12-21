"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AuthNavAction from "../../auth/AuthNavAction";
import christmasOffer from "../../../data/christmasOffer";
import brandLogo from "../../../assets/images/hero/logo.png";
import ChristmasCornerOrnaments from "./ChristmasCornerOrnaments";
import styles from "./Header.module.css";

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

const navItems = [
  { id: "Home", label: "Home", href: "/" },
  { id: "Programs", label: "Job Ready Programs", href: "/programs" },
  { id: "ORVEXA", label: "ORVEXA", href: "/orvexa" },
  { id: "About", label: "About", href: "/about" },
  { id: "Careers", label: "Careers", href: "/careers" },
  { id: "Contact", label: "Contact", href: "/#contact" },
];

export default function Header({ fixed = false, activeItem = "" }) {
  const [selectedItem, setSelectedItem] = useState(activeItem);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function closeOnOutsideClick(event) {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header
      className={`${styles.navbar} ${fixed ? styles.fixed : ""}`}
      ref={headerRef}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Innoknowvex home">
          <Image
            src={brandLogo}
            alt="INNOKNOWVEX"
            width={400}
            height={70}
            priority
            unoptimized
            className={styles.logo}
          />
        </Link>

        <nav
          id="main-navigation"
          className={styles.links}
          data-open={menuOpen}
          aria-label="Main navigation"
        >
          {navItems.map((item, index) => {
            const isActive =
              item.id === selectedItem || item.label === selectedItem;
            return (
              <span className={styles.navItem} key={item.id}>
                <Link
                  href={item.href}
                  className={isActive ? styles.activeLink : styles.link}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    setSelectedItem(item.id);
                    setMenuOpen(false);
                  }}
                >
                  {item.label}
                </Link>
                {index < navItems.length - 1 && (
                  <span className={styles.navStar} aria-hidden="true">
                    ❄
                  </span>
                )}
              </span>
            );
          })}
          <Link
            className={styles.mobileOffer}
            href="/programs"
            onClick={() => {
              setSelectedItem("Programs");
              setMenuOpen(false);
            }}
          >
            <span className={styles.mobileOfferIcon} aria-hidden="true">
              🎄
            </span>
            <span className={styles.mobileOfferText}>
              <strong className={styles.mobileOfferTitle}>Christmas Offer</strong>
              <span className={styles.mobileOfferDetail}>
                Offline &amp; Online · Save up to{" "}
                {formatPrice(christmasOffer.offline.discount)}
              </span>
            </span>
            <span className={styles.mobileOfferArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </nav>

        <div className={styles.actions}>
          <Link
            aria-label={`Christmas offer: save up to ${formatPrice(
              christmasOffer.offline.discount,
            )} on offline and online programs. Explore programs.`}
            className={styles.offerLink}
            href="/programs"
          >
            <span className={styles.offerTitle}>
              <span className={styles.offerTree} aria-hidden="true">
                🎄
              </span>
              <span className={styles.offerTitleText}>Christmas Offer</span>
            </span>
            <span className={styles.offerText}>
              <span className={styles.offerScope}>Offline &amp; Online</span>
              <span className={styles.offerSaving}>
                {" "}· Save up to {formatPrice(christmasOffer.offline.discount)}
              </span>
              <span className={styles.offerArrow} aria-hidden="true">
                {" "}
                →
              </span>
            </span>
          </Link>
          <AuthNavAction />
          <button
            className={styles.mobileMenuButton}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <ChristmasCornerOrnaments />
    </header>
  );
}
