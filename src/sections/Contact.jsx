import {
  IconMail,
  IconMapPin,
  IconBrandGithub,
  IconBrandLinkedin,
  IconSend,
} from '@tabler/icons-react';

import { TextInput, Textarea, Button } from '@mantine/core';

// import './Contact.css';
import '../styles/Contact.css';

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <span className="section-label">GET IN TOUCH</span>
        <h2>Let's Work <span>Together</span></h2>
        <p>
          Have a project in mind, an opportunity to discuss,
          or simply want to connect? I'd love to hear from you.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-information">
          <h3>Let's start a conversation.</h3>

          <p>
            I'm open to frontend development opportunities,
            UI/UX design projects and collaborations.
          </p>

          <div className="contact-detail">
            <div className="contact-icon">
              <IconMail size={21} />
            </div>
            <div>
              <span>Email</span>
              <a href="mailto:YOUR_EMAIL@example.com">
                alexbagabe@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">
              <IconMapPin size={21} />
            </div>
            <div>
              <span>Location</span>
              <p>Uganda</p>
            </div>
          </div>

          <div className="contact-socials">
            <a href="YOUR_GITHUB_URL" target="_blank" rel="noreferrer" aria-label="GitHub">
              <IconBrandGithub size={21} />
            </a>

            <a href="YOUR_LINKEDIN_URL" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <IconBrandLinkedin size={21} />
            </a>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <h3>Send me a message</h3>

          <TextInput
            label="Your Name"
            placeholder="Enter your name"
            required
          />

          <TextInput
            label="Email Address"
            placeholder="Enter your email"
            type="email"
            required
          />

          <TextInput
            label="Subject"
            placeholder="What is this regarding?"
            required
          />

          <Textarea
            label="Message"
            placeholder="Write your message here..."
            minRows={5}
            autosize
            required
          />

          <Button
            type="submit"
            color="teal"
            rightSection={<IconSend size={17} />}
            fullWidth
          >
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
