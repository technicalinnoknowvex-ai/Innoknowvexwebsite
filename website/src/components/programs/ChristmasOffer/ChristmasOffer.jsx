"use client";

import Image from "next/image";
import Link from "next/link";
import offerOfflineImage from "../../../assets/images/Offer/offerorvexa.png";
import offerOnlineImage from "../../../assets/images/Offer/offeronline.png";
import christmasOffer from "../../../data/christmasOffer";
import styles from "./ChristmasOffer.module.css";

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ChristmasOffer({ isOffline, programTitle }) {
  const offer = isOffline ? christmasOffer.offline : christmasOffer.online;
  const offerImage = isOffline ? offerOfflineImage : offerOnlineImage;

  return (
    <section className={styles.section} aria-labelledby="christmas-offer-title">
      <div className={`${styles.card} ${styles.offerShowcase}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <span aria-hidden="true">🎄</span>
            Christmas Offer · Early Enrolment
          </span>
          <h2 id="christmas-offer-title">
            Enroll early. Save {formatPrice(offer.discount)}.
          </h2>
          <p>
            A Christmas gift for early birds — enroll in {programTitle} and save{" "}
            {formatPrice(offer.discount)}. Only the first{" "}
            {christmasOffer.seatLimit} members can claim it.
          </p>
          <Link className={styles.cta} href="#pricing-title">
            Claim offer <span aria-hidden="true">→</span>
          </Link>
          <p className={styles.endsNote}>
            <span aria-hidden="true">⏳</span> Offer ends {christmasOffer.endDateLabel}
          </p>
        </div>
        <Link
          className={styles.imageLink}
          href="#pricing-title"
          aria-label={`Claim the Christmas offer and save ${formatPrice(offer.discount)} on ${programTitle}`}
        >
          <Image
            alt={`Christmas offer: save ${formatPrice(offer.discount)} on ${programTitle}, only for the first ${christmasOffer.seatLimit} members`}
            className={styles.offerImage}
            preload
            sizes="(max-width: 700px) 320px, (max-width: 860px) 360px, 400px"
            src={offerImage}
          />
        </Link>
      </div>
    </section>
  );
}
