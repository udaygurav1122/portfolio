import { personalInfo } from "../../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer" style={{ justifyContent: "center" }}>
      <div>
        &copy; {new Date().getFullYear()} <strong>{personalInfo.name}</strong> &bull;
        Fullstack Developer (Bengaluru, India)
      </div>
    </footer>
  );
}
