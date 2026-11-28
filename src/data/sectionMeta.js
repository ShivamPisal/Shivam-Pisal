// Shared assets used by several sections.
import { responsiveImage } from "../utils/responsiveImage";

export { smoothEase } from "../utils/motion";

export const heroImage = responsiveImage("profile-photo");

// Served from public/ so the URL stays stable for links shared elsewhere.
export const resumeFile = "/resume.pdf";
