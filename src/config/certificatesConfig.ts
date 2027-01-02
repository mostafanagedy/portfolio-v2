import { CertificateCategory } from "../types/certificate";

/**
 * Verified mappings from official Coursera credential IDs to human-readable course titles.
 * Each title is the exact course name printed on the certificate PDF in mostafanagedy/my_Certificates.
 */
export const KNOWN_COURSERA_TITLES: Record<string, string> = {
  "0OT599ROI9WB": "Advanced Git and GitHub Practices",
  "AES78H2QT46A": "Advanced DevOps Tools and Practices",
  "EMP3VL4QSEIE": "Advanced React",
  "FRDMNT5QB896": "Version Control",
  "G7L4WL2I20DZ": "React Basics",
  "GQNZSX1DWHSL": "Coding Interview Preparation",
  "NR8SY72NX4V9": "Principles of UX/UI Design",
  "Q8XS94ONPAGY": "Foundations of DevOps and Git",
  "SG1KDJJN4JLU": "Introduction to Front-End Development",
  "UNDWNN0M0NU7": "Build Automation and Continuous Integration",
  "ZWATD25QO1RP": "Delivering Quality Work with Agility",
};

/**
 * Individual certificate configuration overrides.
 * Keyed by stable repository filename or slug.
 */
export interface CertificateConfigOverride {
  /**
   * Whether visitors are permitted to download this certificate.
   * If false, the Download button is omitted and direct download via the UI is disabled.
   */
  allowDownload?: boolean;

  /**
   * Whether to feature this certificate in the Featured Certificates top section.
   */
  featured?: boolean;

  /**
   * Custom display title override if desired.
   */
  displayTitle?: string;

  /**
   * Explicit issuer override.
   */
  issuer?: string;

  /**
   * Verified issue date (e.g. "2026-02", "Feb 2026", "2024").
   */
  issueDate?: string;

  /**
   * Category override.
   */
  category?: CertificateCategory;

  /**
   * Genuine external verification link (only when real official verification page exists).
   * Note: Do NOT use ordinary GitHub blob links as verification URLs.
   */
  verificationUrl?: string;
}

export interface CertificatesConfig {
  /**
   * Default download policy for newly discovered certificates in the repository.
   * Defaults to true (downloadable).
   */
  defaultAllowDownload: boolean;

  /**
   * Primary intended repository URL provided by the user.
   */
  intendedRepoUrl: string;

  /**
   * Fallback repository URL if the intended repository is unavailable (e.g. username typo).
   */
  fallbackRepoUrl: string;

  /**
   * Repository files that are not real, separate credentials and must not be listed.
   * "End-to-End Software Development Workshop.pdf" is a byte-identical copy of
   * "Coursera NR8SY72NX4V9.pdf" (Principles of UX/UI Design, May 11, 2026), so listing it
   * would show the same certificate twice under a title and date it does not have.
   */
  excludedFiles?: string[];

  /**
   * Certificate-specific overrides keyed by filename (or slug).
   */
  overrides: Record<string, CertificateConfigOverride>;
}

export const certificatesConfig: CertificatesConfig = {
  defaultAllowDownload: true,
  intendedRepoUrl: "https://github.com/mostafanagedy/my_Certificates",
  fallbackRepoUrl: "https://github.com/mostafanagedy/my_Certificates",

  excludedFiles: ["End-to-End Software Development Workshop.pdf"],

  overrides: {
    // -------------------------------------------------------------
    // Featured Certificates (Displayed in Top Spotlight Section: Exactly 3 items)
    // -------------------------------------------------------------
    "Coursera 0OT599ROI9WB.pdf": {
      displayTitle: "Advanced Git and GitHub Practices",
      featured: true,
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      verificationUrl: "https://coursera.org/verify/0OT599ROI9WB",
      issueDate: "May 13, 2026",
    },
    "CertificateOfCompletion_JavaScript Essential Training.pdf": {
      displayTitle: "JavaScript Essential Training",
      featured: true,
      allowDownload: true,
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 22, 2026",
    },
    "CertificateOfCompletion_Agile Software Development.pdf": {
      displayTitle: "Agile Software Development",
      featured: true,
      allowDownload: true,
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 09, 2026",
    },

    // -------------------------------------------------------------
    // Controlled Downloads (Example: Restricted Download Certificates)
    // -------------------------------------------------------------
    "CertificateOfCompletion_Personal Branding Strategies for People Who Hate the Spotlight with Goldie Chan.pdf": {
      displayTitle: "Personal Branding Strategies for People Who Hate the Spotlight with Goldie Chan",
      allowDownload: false,
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 17, 2026",
    },
    "CertificateOfCompletion_Communication within Teams 2021.pdf": {
      displayTitle: "Communication within Teams (2021)",
      allowDownload: false,
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 17, 2026",
    },
    "Coursera SG1KDJJN4JLU.pdf": {
      displayTitle: "Introduction to Front-End Development",
      allowDownload: false,
      verificationUrl: "https://coursera.org/verify/SG1KDJJN4JLU",
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "Feb 14, 2026",
    },

    // -------------------------------------------------------------
    // Coursera Courses with Official Verification URLs
    // -------------------------------------------------------------
    "Coursera AES78H2QT46A.pdf": {
      displayTitle: "Advanced DevOps Tools and Practices",
      verificationUrl: "https://coursera.org/verify/AES78H2QT46A",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "May 20, 2026",
    },
    "Coursera EMP3VL4QSEIE.pdf": {
      displayTitle: "Advanced React",
      verificationUrl: "https://coursera.org/verify/EMP3VL4QSEIE",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "May 2, 2026",
    },
    "Coursera FRDMNT5QB896.pdf": {
      displayTitle: "Version Control",
      verificationUrl: "https://coursera.org/verify/FRDMNT5QB896",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "Apr 22, 2026",
    },
    "Coursera G7L4WL2I20DZ.pdf": {
      displayTitle: "React Basics",
      verificationUrl: "https://coursera.org/verify/G7L4WL2I20DZ",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "Apr 25, 2026",
    },
    "Coursera GQNZSX1DWHSL.pdf": {
      displayTitle: "Coding Interview Preparation",
      verificationUrl: "https://coursera.org/verify/GQNZSX1DWHSL",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "May 12, 2026",
    },
    "Coursera NR8SY72NX4V9.pdf": {
      displayTitle: "Principles of UX/UI Design",
      verificationUrl: "https://coursera.org/verify/NR8SY72NX4V9",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "May 11, 2026",
    },
    "Coursera Q8XS94ONPAGY.pdf": {
      displayTitle: "Foundations of DevOps and Git",
      verificationUrl: "https://coursera.org/verify/Q8XS94ONPAGY",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "May 12, 2026",
    },
    "Coursera UNDWNN0M0NU7.pdf": {
      displayTitle: "Build Automation and Continuous Integration",
      verificationUrl: "https://coursera.org/verify/UNDWNN0M0NU7",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "May 17, 2026",
    },
    "Coursera ZWATD25QO1RP.pdf": {
      displayTitle: "Delivering Quality Work with Agility",
      verificationUrl: "https://coursera.org/verify/ZWATD25QO1RP",
      allowDownload: true,
      issuer: "Coursera",
      category: "Coursera",
      issueDate: "Feb 10, 2026",
    },

    // -------------------------------------------------------------
    // LinkedIn Learning Courses (titles and dates as printed on each PDF)
    // -------------------------------------------------------------
    "CertificateOfCompletion_Building Website Interactivity with JavaScript.pdf": {
      displayTitle: "Building Website Interactivity with JavaScript",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 01, 2026",
    },
    "CertificateOfCompletion_C Development Advanced Concepts Lambda Expressions and Best Practices.pdf": {
      displayTitle: "C++ Development: Advanced Concepts, Lambda Expressions, and Best Practices",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 14, 2026",
    },
    "CertificateOfCompletion_C Essential Training.pdf": {
      displayTitle: "C++ Essential Training",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 22, 2026",
    },
    "CertificateOfCompletion_Create a Quick Clean and Cheap Website with Bootstrap Templates.pdf": {
      displayTitle: "Create a Quick, Clean, and Cheap Website with Bootstrap Templates",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 14, 2026",
    },
    "CertificateOfCompletion_Creating a Responsive Web Design Advanced Techniques.pdf": {
      displayTitle: "Creating a Responsive Web Design: Advanced Techniques",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 01, 2026",
    },
    "CertificateOfCompletion_Critical Thinking for Software Engineers Practical Approach to Complex Software Engineering Challenges.pdf": {
      displayTitle: "Critical Thinking for Software Engineers: Practical Approach to Complex Software Engineering Challenges",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 17, 2026",
    },
    "CertificateOfCompletion_CSS Layouts From Float to Flexbox and Grid.pdf": {
      displayTitle: "CSS Layouts: From Float to Flexbox and Grid",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 23, 2026",
    },
    "CertificateOfCompletion_HTML CSS and JavaScript Building the Web.pdf": {
      displayTitle: "HTML, CSS, and JavaScript: Building the Web",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 22, 2026",
    },
    "CertificateOfCompletion_HTML Essential Training.pdf": {
      displayTitle: "HTML Essential Training",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 01, 2026",
    },
    "CertificateOfCompletion_Learn JavaScript Write Modern Code with JavaScript ESNext.pdf": {
      displayTitle: "Learn JavaScript: Write Modern Code with JavaScript ESNext",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 08, 2026",
    },
    "CertificateOfCompletion_Learning Software Version Control.pdf": {
      displayTitle: "Learning Software Version Control",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 08, 2026",
    },
    "CertificateOfCompletion_Microsoft Entra ID for Python Developers.pdf": {
      displayTitle: "Microsoft Entra ID for Python Developers",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 28, 2026",
    },
    "CertificateOfCompletion_ObjectOriented Programming with C.pdf": {
      displayTitle: "Object-Oriented Programming with C++",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 01, 2026",
    },
    "CertificateOfCompletion_Software Development Life Cycle SDLC.pdf": {
      displayTitle: "Software Development Life Cycle (SDLC)",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Mar 01, 2026",
    },
    "CertificateOfCompletion_Tech Career Skills Effective Technical Communication.pdf": {
      displayTitle: "Tech Career Skills: Effective Technical Communication",
      issuer: "LinkedIn Learning",
      category: "LinkedIn Learning",
      issueDate: "Feb 17, 2026",
    },
  },
};
