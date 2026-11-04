"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { Arrow } from "@/components/BrandUI";

export default function ThankYouPage() {
  return (
    <div className="thank-you-page">
      <div className="thank-you-content">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="thank-you-visual"
        >
          <div className="asterisk-wrap">
            <Image
              src="/images/hero/ASTERISK-FULLCOLOR.svg"
              alt="MARKTN Asterisk"
              width={60}
              height={60}
              className="thank-you-asterisk"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="thank-you-text"
        >
          <p className="eyebrow">Message Received</p>
          <h1>Beyond the brief, <br /><span className="accent-text">we&apos;re on it.</span></h1>
          <p>
            Thank you for reaching out. Our team is reviewing your enquiry,
            and we&apos;ll be in touch shortly to explore the possibilities together.
          </p>

          <Link href="/" className="button-link">
            <span className="button-label">
              Return Home
              <Arrow />
            </span>
          </Link>
        </motion.div>
      </div>

      <style jsx>{`
        .thank-you-page {
          min-height: 100svh;
          display: grid;
          place-items: center;
          padding: var(--gutter);
          background: var(--paper);
          text-align: center;
        }
        .thank-you-content {
          max-width: 600px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 48px;
        }
        .thank-you-visual {
          position: relative;
        }
        .asterisk-wrap {
          width: 120px;
          height: 120px;
          display: grid;
          place-items: center;
          background: var(--surface);
          border-radius: 50%;
          padding: 20px;
          box-shadow: 0 20px 40px #1715121a;
        }
        .thank-you-asterisk {
          width: 60%;
          height: auto;
          animation: float 3s ease-in-out infinite;
        }
        .thank-you-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 32px;
        }
        .thank-you-text h1 {
          font-size: clamp(32px, 5vw, 64px);
          line-height: 1.1;
          letter-spacing: -0.04em;
          margin: 0;
        }
        .thank-you-text p {
          font-size: 16px;
          line-height: 1.7;
          color: var(--muted);
          max-width: 480px;
          margin: 0 0 20px 0;
        }
        .button-link {
          margin-top: 22px;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
