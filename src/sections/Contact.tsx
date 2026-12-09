import { useState, type FormEvent } from "react";
import Icon from "../components/Icon";

const FORM_ENDPOINT = "";

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [submission, setSubmission] = useState<{
    status: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    setSubmission(null);
    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
      setSubmission({
        status: "success",
        message: "Your email app should open to complete the message.",
      });
      window.location.href = `mailto:tusharshinderajput2004@gmail.com?subject=${subject}&body=${body}`;
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) {
        setSubmission({
          status: "error",
          message: "Your message could not be sent. Please try again.",
        });
        return;
      }
      setSubmission({ status: "success", message: "Your message has been sent." });
    } catch {
      setSubmission({
        status: "error",
        message: "A network error prevented your message from being sent. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-head reveal">
        <p>07 · Contact</p>
        <h2>
          Let&apos;s build something <em>together.</em>
        </h2>
      </div>
      <div className="contact-grid">
        <div className="contact-info reveal">
          <a className="email-link" href="mailto:tusharshinderajput2004@gmail.com">
            <Icon name="mail" size={22} />
            <span>tusharshinderajput2004@gmail.com</span>
            <Icon name="arrow" />
          </a>
          <div className="contact-links">
            <a href="tel:+919021644331">
              <Icon name="phone" />
              <span>
                <small>Phone</small>+91-9021644331
              </span>
            </a>
            <a href="https://linkedin.com/in/tushar-shinde-link" target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
              <span>
                <small>LinkedIn</small>linkedin.com/in/tushar-shinde-link
              </span>
            </a>
            <a href="https://github.com/Tushar1234shinde" target="_blank" rel="noreferrer">
              <Icon name="github" />
              <span>
                <small>GitHub</small>github.com/Tushar1234shinde
              </span>
            </a>
          </div>
          <a className="button button-outline contact-resume" href="/resume.pdf" download>
            Download Resume
          </a>
        </div>
        <form onSubmit={handleSubmit} className="contact-form reveal" aria-busy={isSending}>
          <div className="form-row">
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required placeholder="you@email.com" />
            </label>
          </div>
          <label>
            Message
            <textarea name="message" required rows={5} placeholder="Tell me about your project" />
          </label>
          <button className="button" type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send Message"} <Icon name="arrow" />
          </button>
          {submission && (
            <p
              className="form-feedback"
              data-status={submission.status}
              role={submission.status === "error" ? "alert" : "status"}
              aria-live={submission.status === "error" ? "assertive" : "polite"}
            >
              {submission.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
