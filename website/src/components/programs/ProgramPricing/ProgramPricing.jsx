"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { startCheckout } from "../../../lib/checkout";
import { getProgramPricing } from "../../../services/programService";
import christmasOffer from "../../../data/christmasOffer";
import LoadingIndicator from "../../common/LoadingIndicator/LoadingIndicator";
import { userFacingError } from "../../../lib/user-facing-error";
import styles from "./ProgramPricing.module.css";

const planBenefits = [
  { label: "Job guarantee", highlight: true, selfLearning: false, mentorPaced: false, professional: true },
  { label: "AI-integrated hands-on learning", highlight: true, selfLearning: false, mentorPaced: true, professional: true },
  { label: "Job-ready industry skills", highlight: true, selfLearning: true, mentorPaced: true, professional: true },
  { label: "Hands-on internship", selfLearning: true, mentorPaced: true, professional: true },
  { label: "Real-world portfolio projects", selfLearning: true, mentorPaced: true, professional: true },
  { label: "Live interactive sessions", selfLearning: false, mentorPaced: true, professional: true },
  { label: "Recorded sessions access", selfLearning: true, mentorPaced: true, professional: true },
  { label: "Dedicated doubt clearing", selfLearning: false, mentorPaced: true, professional: true },
  { label: "1-on-1 mentor guidance", selfLearning: false, mentorPaced: true, professional: true },
  { label: "Industry certification", selfLearning: true, mentorPaced: true, professional: true },
  { label: "Placement support & mock interviews", selfLearning: false, mentorPaced: false, professional: true },
];

const planDetails = [
  // Temporarily commented out — uncomment these two cards to restore them in the future.
  // {
  //   key: "selfLearning",
  //   name: "Self-Learning",
  //   description: "Learn at your own pace with the resources you need to succeed independently.",
  // },
  // {
  //   key: "mentorPaced",
  //   name: "Mentor-Paced",
  //   description: "Get personalized guidance, mentor support, and live sessions for accelerated learning.",
  // },
  {
    key: "professional",
    name: "Professional",
    description:
      "Complete AI-integrated training designed to build job-ready skills, real project experience, and confident career placement.",
    featured: true,
  },
];

function formatPrice(amount, currency) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function PricingCard({
  benefits,
  currency,
  description,
  name,
  price,
  featured,
  flatRate,
  onEnroll,
}) {
  return (
    <article className={`${styles.card} ${featured ? styles.featuredCard : ""}`}>
      <span
        className={styles.offerTag}
        title={`Christmas offer ends ${christmasOffer.endDateFull}`}
      >
        <span aria-hidden="true">🎄</span> Christmas Offer
      </span>
      {featured && <span className={styles.popularBadge}>CAREER-READY</span>}
      <div className={styles.cardHeading}>
        <span className={styles.planMark} aria-hidden="true">✦</span>
        <h3>{name}</h3>
      </div>
      <div className={styles.priceBlock}>
        <p className={styles.currentPrice}>{formatPrice(price.currentPrice, currency)}</p>
        {price.actualPrice > price.currentPrice && (
          <p className={styles.actualPrice}>{formatPrice(price.actualPrice, currency)}</p>
        )}
      </div>
      <p className={styles.description}>{description}</p>
      <button className={styles.enrollButton} onClick={onEnroll} type="button">
        Enroll Now <span aria-hidden="true">→</span>
      </button>
      <ul className={styles.benefits} aria-label={`${name} benefits`}>
        {benefits.map(({ label, included, highlight }) => (
          <li
            className={`${included ? styles.included : styles.excluded} ${highlight ? styles.highlightedBenefit : ""}`}
            key={label}
          >
            <span aria-hidden="true">{included ? "✓" : "×"}</span>
            {label}
          </li>
        ))}
      </ul>
      {flatRate && <p className={styles.flatRateNote}>One offline program. Every benefit included.</p>}
    </article>
  );
}

export default function ProgramPricing({ courseNames, isOffline, programTitle }) {
  const router = useRouter();
  const [pricingState, setPricingState] = useState({ key: "", data: null, error: "" });
  const [retryCount, setRetryCount] = useState(0);
  const lookupKey = courseNames.join("|");
  const requestKey = `${lookupKey}#${retryCount}`;

  useEffect(() => {
    let isCurrent = true;

    getProgramPricing(courseNames)
      .then((result) => {
        if (isCurrent) {
          setPricingState({ key: requestKey, data: result, error: "" });
        }
      })
      .catch((loadError) => {
        if (isCurrent) {
          setPricingState({
            key: requestKey,
            data: null,
            error: userFacingError(loadError, "We couldn’t load pricing. Please try again."),
          });
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [courseNames, requestKey]);

  const pricing = pricingState.key === requestKey ? pricingState.data : null;
  const error = pricingState.key === requestKey ? pricingState.error : "";

  if (error) {
    return (
      <section className={styles.section} aria-labelledby="pricing-title">
        <div className={styles.heading}>
          <span className={styles.eyebrow}>CHOOSE YOUR LEARNING PATH</span>
          <h2 id="pricing-title">Program pricing</h2>
        </div>
        <div className={styles.errorState} role="alert">
          <p>{error}</p>
          <button onClick={() => setRetryCount((count) => count + 1)} type="button">
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (!pricing) {
    return (
      <section className={styles.section} aria-labelledby="pricing-title" aria-busy="true">
        <div className={styles.heading}>
          <span className={styles.eyebrow}>CHOOSE YOUR LEARNING PATH</span>
          <h2 id="pricing-title">Program pricing</h2>
        </div>
        <LoadingIndicator
          className={styles.loadingState}
          label={`Loading pricing for ${programTitle}…`}
        />
      </section>
    );
  }

  if (isOffline) {
    const benefits = planBenefits.map(({ label, highlight }) => ({
      label,
      highlight,
      included: true,
    }));

    return (
      <section className={styles.section} aria-labelledby="pricing-title">
        <div className={styles.heading}>
          <span className={styles.eyebrow}>ONE COMPLETE OFFLINE EXPERIENCE</span>
          <h2 id="pricing-title">Everything included, in person</h2>
          <p>One offline enrollment includes every program benefit, from guided learning to career support.</p>
        </div>
        <div className={styles.offlineGrid}>
          <PricingCard
            benefits={benefits}
            currency={pricing.currency}
            description="Learn in person with AI-integrated practice, job-ready projects, dedicated mentorship, and full career support."
            flatRate
            name="Complete Offline Program"
            onEnroll={() => startCheckout({
              courseName: pricing.courseName,
              planKey: "offline_all_inclusive",
              programTitle,
              router,
            })}
            price={pricing.selfLearning}
          />
          <aside className={styles.offlineCallout}>
            <span className={styles.calloutIcon} aria-hidden="true">✦</span>
            <h3>All the support. One enrollment.</h3>
            <p>Get AI-integrated learning, job-ready skills, internship experience, certification, placement support, and mock interviews together.</p>
          </aside>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.heading}>
        <span className={styles.eyebrow}>ALL-IN-ONE PROFESSIONAL TRACK</span>
        <h2 id="pricing-title">Master Job-Ready Skills. Powered by AI.</h2>
        <p>
          One complete Professional program combining AI-integrated learning, real
          internships, expert mentorship, and career placement support.
        </p>
      </div>
      <div className={planDetails.length > 1 ? styles.cardGrid : styles.singlePlanGrid}>
        {planDetails.map((plan) => (
          <PricingCard
            benefits={planBenefits.map(({ label, highlight, [plan.key]: included }) => ({
              label,
              highlight,
              included,
            }))}
            currency={pricing.currency}
            description={plan.description}
            featured={plan.featured}
            key={plan.key}
            name={plan.name}
            onEnroll={() => startCheckout({
              courseName: pricing.courseName,
              planKey: plan.key,
              programTitle,
              router,
            })}
            price={pricing[plan.key]}
          />
        ))}
        {planDetails.length === 1 && (
          <aside className={`${styles.offlineCallout} ${styles.videoCallout}`}>
            <video
              aria-hidden="true"
              autoPlay
              className={styles.calloutVideo}
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              draggable={false}
              loop
              muted
              onContextMenu={(event) => event.preventDefault()}
              playsInline
              preload="metadata"
            >
              <source src="/programs/pricecardvideo.mp4" type="video/mp4" />
            </video>
            <div className={styles.calloutOverlay} aria-hidden="true" />
            <div className={styles.calloutContent}>
              <span className={styles.calloutBadge}>AI-INTEGRATED · JOB-READY</span>
              <h3>Everything you need to go from learner to hired professional.</h3>
              <p>
                Skip basic theory tracks — build practical, portfolio-ready solutions using
                modern AI workflows alongside live mentors and placement guidance.
              </p>
              <ul className={styles.advantageList}>
                <li>
                  <strong>AI-Integrated Learning</strong>
                  <span>Apply modern AI tools &amp; smart workflows directly inside real projects</span>
                </li>
                <li>
                  <strong>Job-Ready Industry Skills</strong>
                  <span>Train on production standards backed by internships &amp; mock interviews</span>
                </li>
                <li>
                  <strong>Complete Placement Support</strong>
                  <span>1-on-1 mentorship, verified certification &amp; career readiness coaching</span>
                </li>
              </ul>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
