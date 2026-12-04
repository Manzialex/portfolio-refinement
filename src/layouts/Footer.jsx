
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconArrowUp,
} from '@tabler/icons-react';

import './Footer.css';

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>Manzi<span>.</span></h3>
          <p>Frontend Developer & UI/UX Designer</p>
        </div>

        <div className="footer-socials">
          <a
            href="YOUR_GITHUB_URL"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <IconBrandGithub size={19} />
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <IconBrandLinkedin size={19} />
          </a>
        </div>

        <a href="#home" className="back-to-top">
          Back to top
          <IconArrowUp size={17} />
        </a>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Manzi Alex. All rights reserved.</p>
        <p>Designed & built with care.</p>
      </div>
    </footer>
  );
}

export default Footer;
