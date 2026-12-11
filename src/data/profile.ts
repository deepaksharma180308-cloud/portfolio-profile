import avatarImage from "../assets/images/deepak-profile.webp";
export interface FocusArea {
  title: string;
  description: string;
}

export interface PortfolioProfile {
  name: string;
  headline: string;
  location: string;
  email: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string;
  githubUsername: string;
  avatarSrc: string;
  focusAreas: FocusArea[];
}

export const PROFILE: PortfolioProfile = {
  name: "Deepak Sharma",
  headline: "B.Tech AIML Student | Aspiring Software Developer",
  location: "Bengaluru, Karnataka, India",
  email: "deepaksharma6097836@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/deepak-sharma-07186b415/",
  linkedinHandle: "linkedin.com/in/deepak-sharma-07186b415",
  githubUrl: "https://github.com/deepaksharma180308-cloud",
  githubUsername: "deepaksharma180308-cloud",
  avatarSrc: avatarImage,
  focusAreas: [
    {
      title: "Software Development",
      description:
        "Designing clean, maintainable applications with structured problem-solving and responsive user interfaces.",
    },
    {
      title: "AI & Machine Learning",
      description:
        "Building strong academic foundations in artificial intelligence, data modeling, and machine learning workflows.",
    },
    {
      title: "Open-Source Collaboration",
      description:
        "Sharing code, practicing version control, and documenting technical work openly on GitHub.",
    },
  ],
};
