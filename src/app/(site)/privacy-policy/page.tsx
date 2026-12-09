
import type { Metadata } from "next";
import Link from "next/link";

import StayInTouch from "@/components/home/StayInTouch";

export const metadata: Metadata = {
  title: "Privacy Policy | Prayer.Social",
  description:
    "Learn about Prayer.Social's privacy practices, personal information, data protection, and privacy rights.",
};

const container =
  "mx-auto w-full max-w-[1440px] px-6 sm:px-8 md:px-10 lg:px-16 xl:px-24";

const ORIGINAL_POLICY_URL =
  "https://prayer.social/privacy-policy/";

type PolicySection = {
  id: string;
  title: string;
  summary: string;
};

const policySections: PolicySection[] = [
  {
    id: "information-we-collect",
    title: "WHAT INFORMATION DO WE COLLECT?",
    summary:
      "This section covers information supplied by users, application permissions, and information collected automatically.",
  },
  {
    id: "how-we-process-information",
    title: "HOW DO WE PROCESS YOUR INFORMATION?",
    summary:
      "Explains the purposes of account management, communication, security, and service improvement.",
  },
  {
    id: "legal-bases",
    title:
      "WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR PERSONAL INFORMATION?",
    summary:
      "Describes the legal grounds for processing information under applicable data protection laws.",
  },
  {
    id: "information-sharing",
    title:
      "WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?",
    summary:
      "Explains situations in which personal information may be shared with other parties.",
  },
  {
    id: "cookies",
    title:
      "DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?",
    summary:
      "Addresses cookies and related technologies used by online services.",
  },
  {
    id: "social-logins",
    title: "HOW DO WE HANDLE YOUR SOCIAL LOGINS?",
    summary:
      "Explains information that may be received through third-party account sign-in.",
  },
  {
    id: "data-retention",
    title: "HOW LONG DO WE KEEP YOUR INFORMATION?",
    summary:
      "Describes the retention, deletion, and anonymization of personal information.",
  },
  {
    id: "information-security",
    title: "HOW DO WE KEEP YOUR INFORMATION SAFE?",
    summary:
      "Discusses safeguards intended to protect personal information and associated risks.",
  },
  {
    id: "privacy-rights",
    title: "WHAT ARE YOUR PRIVACY RIGHTS?",
    summary:
      "Explains privacy choices, account controls, and rights that may apply in different jurisdictions.",
  },
  {
    id: "do-not-track",
    title: "CONTROLS FOR DO-NOT-TRACK FEATURES",
    summary:
      "Describes the treatment of browser Do Not Track signals.",
  },
  {
    id: "california-rights",
    title:
      "DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?",
    summary:
      "Addresses additional privacy protections and requests available to qualifying California residents.",
  },
  {
    id: "policy-updates",
    title: "DO WE MAKE UPDATES TO THIS NOTICE?",
    summary:
      "Explains how changes to the privacy notice are communicated.",
  },
  {
    id: "contact-us",
    title:
      "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?",
    summary:
      "Provides contact information for questions concerning this notice.",
  },
  {
    id: "review-update-delete",
    title:
      "HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?",
    summary:
      "Describes how to request access, correction, or deletion of personal information.",
  },
];

function PrivacyHero() {
  return (
    <section
      aria-labelledby="privacy-hero-title"
      className="w-full bg-[#2A0D33] text-white"
    >
      <div
        className={`
          ${container}
          flex
          min-h-[300px]
          flex-col
          justify-center
          py-14
          lg:min-h-[340px]
          lg:py-20
        `}
      >
        <h1
          id="privacy-hero-title"
          className="
            text-[36px]
            font-normal
            leading-[1.2]
            tracking-[-0.035em]
            sm:text-[44px]
            lg:text-[52px]
          "
        >
          Privacy Policy
        </h1>

        <p
          className="
            mt-5
            max-w-[650px]
            text-[15px]
            leading-[1.8]
            text-white/90
            sm:text-[16px]
          "
        >
          Your Security and Privacy Is Of Utmost
          Importance To Us
        </p>

        <div className="mt-7">
          <Link
            href="/about"
            className="
              inline-flex
              min-h-[46px]
              items-center
              justify-center
              rounded-[5px]
              bg-white
              px-5
              text-[14px]
              font-semibold
              text-[#2A0D33]
              transition-colors
              duration-200
              hover:bg-[#EEBF1C]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#EEBF1C]
            "
          >
            New Here?
          </Link>
        </div>
      </div>
    </section>
  );
}

function PrivacyContent() {
  return (
    <section
      aria-labelledby="privacy-notice-title"
      className="w-full bg-white py-14 text-[#2A0D33] lg:py-20"
    >
      <div className={container}>
        <div className="max-w-[1000px]">

          {/* INTRODUCTION */}
          <header>
            <h2
              id="privacy-notice-title"
              className="
                text-[25px]
                font-semibold
                leading-[1.3]
                sm:text-[29px]
              "
            >
              PRIVACY NOTICE
            </h2>

            <p className="mt-4 text-[14px] font-semibold">
              Last updated May 29, 2022
            </p>

            <div
              className="
                mt-6
                space-y-5
                text-[15px]
                leading-[1.9]
              "
            >
              <p>
                This page outlines the main topics
                addressed in Prayer Social&apos;s
                published privacy notice.
              </p>

              <p>
                It is a navigational summary, not
                the complete legal notice. For the
                detailed privacy policy, including
                all disclosures and regional
                provisions, please consult the
                complete published version.
              </p>

              <a
                href={ORIGINAL_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  min-h-[44px]
                  items-center
                  rounded-[5px]
                  border
                  border-[#2A0D33]
                  px-5
                  text-[14px]
                  font-semibold
                  transition-colors
                  hover:bg-[#EEBF1C]/20
                "
              >
                Read the complete Privacy Notice
              </a>
            </div>
          </header>

          {/* SUMMARY */}
          <section
            aria-labelledby="policy-summary-title"
            className="mt-12"
          >
            <h2
              id="policy-summary-title"
              className="
                text-[23px]
                font-semibold
                uppercase
                leading-[1.4]
              "
            >
              Summary of Key Points
            </h2>

            <p className="mt-5 text-[15px] leading-[1.9]">
              The notice addresses personal information,
              the purposes of data processing, data
              sharing, security safeguards, retention,
              privacy rights, and ways to contact
              Prayer Social about personal information.
            </p>
          </section>

          {/* TABLE OF CONTENTS */}
          <nav
            aria-labelledby="policy-toc-title"
            className="mt-12"
          >
            <h2
              id="policy-toc-title"
              className="
                text-[23px]
                font-semibold
                uppercase
                leading-[1.4]
              "
            >
              Table of Contents
            </h2>

            <ol className="mt-6 space-y-3">
              {policySections.map((section, index) => (
                <li
                  key={section.id}
                  className="text-[14px] leading-[1.8]"
                >
                  <a
                    href={`#${section.id}`}
                    className="
                      font-semibold
                      underline
                      decoration-[#2A0D33]/30
                      underline-offset-4
                      transition-colors
                      hover:text-[#B57D00]
                      hover:decoration-[#EEBF1C]
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#EEBF1C]
                    "
                  >
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* POLICY SECTIONS */}
          <div className="mt-14 space-y-12 lg:space-y-14">
            {policySections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-8"
              >
                <h2
                  id={`${section.id}-title`}
                  className="
                    text-[19px]
                    font-semibold
                    leading-[1.5]
                    sm:text-[21px]
                  "
                >
                  {index + 1}. {section.title}
                </h2>

                <p
                  className="
                    mt-5
                    text-[15px]
                    font-normal
                    leading-[1.9]
                  "
                >
                  {section.summary}
                </p>

                {section.id === "contact-us" && (
                  <div
                    className="
                      mt-5
                      space-y-2
                      text-[15px]
                      leading-[1.8]
                    "
                  >
                    <p>
                      Email:{" "}
                      <a
                        href="mailto:info@prayer.social"
                        className="
                          underline
                          underline-offset-4
                          hover:text-[#B57D00]
                        "
                      >
                        info@prayer.social
                      </a>
                    </p>

                    <p>Prayer Social</p>
                    <p>6324 Odessa Drive</p>
                    <p>
                      West Bloomfield Township,
                      MI 48324
                    </p>
                    <p>United States</p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* COMPLETE NOTICE */}
          <div
            className="
              mt-14
              border-t
              border-[#2A0D33]/15
              pt-8
            "
          >
            <p className="text-[15px] leading-[1.9]">
              The complete notice contains further
              explanations, disclosures, and information
              about privacy rights. Please refer to
              the approved published version for
              the full policy text.
            </p>

            <a
              href={ORIGINAL_POLICY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-5
                inline-flex
                min-h-[44px]
                items-center
                rounded-[5px]
                bg-[#EEBF1C]
                px-5
                text-[14px]
                font-semibold
                text-[#2A0D33]
                transition-colors
                hover:bg-[#DFAD00]
              "
            >
              View Full Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PrivacyHero />
      <PrivacyContent />
      <StayInTouch />
    </>
  );
}
