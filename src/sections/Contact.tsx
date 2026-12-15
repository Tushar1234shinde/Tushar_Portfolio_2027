import { useState, type FormEvent } from "react";
import Icon from "../components/Icon";
import ResumeLinks from "../components/ResumeLinks";

const FORM_ENDPOINT = "";
const RATE_LIMIT_KEY = "portfolio-contact-submissions";
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 3;

function getSubmissionTimes(): number[] {
  try {
    const stored = JSON.parse(localStorage.getItem(RATE_LIMIT_KEY) ?? "[]");
    if (!Array.isArray(stored)) return [];
    const cutoff = Date.now() - RATE_LIMIT_WINDOW_MS;
    return stored.filter((time): time is number => typeof time === "number" && time >= cutoff);
  } catch {
    return [];
  }
}

function recordSubmission() {
  const times = [...getSubmissionTimes(), Date.now()];
  try {
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(times));
  } catch {
    // Submission can continue if browser storage is unavailable.
  }
}

function createGmailDraftUrl(name: string, email: string, subject: string, message: string) {
  const encodedSubject = encodeURIComponent(`[Portfolio] ${subject} — ${name}`);
  const encodedBody = encodeURIComponent(
    `${message}\n\nFrom: ${name}\nEmail: ${email}`,
  );
  const recipient = encodeURIComponent("tusharshinderajput2004@gmail.com");
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodedSubject}&body=${encodedBody}`;
}

function openGmailDraft(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [submission, setSubmission] = useState<{
    status: "success" | "error";
    message: string;
    draftUrl?: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const honeypot = String(data.get("website") ?? "").trim();

    setSubmission(null);

    if (honeypot) return;

    if (name.length < 2) {
      setSubmission({ status: "error", message: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
      setSubmission({ status: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!subject) {
      setSubmission({ status: "error", message: "Please select what you would like to discuss." });
      return;
    }
    if (message.length < 10) {
      setSubmission({ status: "error", message: "Please add a little more detail (at least 10 characters)." });
      return;
    }

    const submissionTimes = getSubmissionTimes();
    if (submissionTimes.length >= RATE_LIMIT_MAX) {
      setSubmission({
        status: "error",
        message: "You have already sent several messages recently. Please try again in 15 minutes.",
      });
      return;
    }

    if (!FORM_ENDPOINT) {
      recordSubmission();
      const draftUrl = createGmailDraftUrl(name, email, subject, message);
      openGmailDraft(draftUrl);
      setSubmission({
        status: "success",
        message: "Your Gmail draft is ready. Review it and press Send to deliver your message.",
        draftUrl,
      });
      event.currentTarget.reset();
      return;
    }

    setIsSending(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10_000);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
        signal: controller.signal,
      });
      if (!response.ok) {
        if (response.status >= 500) {
          const draftUrl = createGmailDraftUrl(name, email, subject, message);
          openGmailDraft(draftUrl);
          setSubmission({
            status: "error",
            message: "The online service is unavailable. Continue with the Gmail draft instead.",
            draftUrl,
          });
          recordSubmission();
          event.currentTarget.reset();
          return;
        }
        setSubmission({
          status: "error",
          message: "Your message could not be sent. Please try again.",
        });
        return;
      }
      recordSubmission();
      setSubmission({ status: "success", message: "Your message has been sent." });
      event.currentTarget.reset();
    } catch {
      const draftUrl = createGmailDraftUrl(name, email, subject, message);
      openGmailDraft(draftUrl);
      setSubmission({
        status: "error",
        message: "The online service is unavailable. Continue with the Gmail draft instead.",
        draftUrl,
      });
      recordSubmission();
      event.currentTarget.reset();
    } finally {
      window.clearTimeout(timeoutId);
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
          <ResumeLinks className="contact-resume-links" />
        </div>
        <form onSubmit={handleSubmit} className="contact-form reveal" aria-busy={isSending}>
          <div className="honeypot" aria-hidden="true">
            <label>
              Website
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="form-row">
            <label>
              Name
              <input name="name" required minLength={2} maxLength={80} placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required maxLength={120} placeholder="you@email.com" />
            </label>
          </div>
          <label>
            Subject
            <select name="subject" required defaultValue="">
              <option value="" disabled>Select a subject</option>
              <option value="Job opportunity">Job opportunity</option>
              <option value="Project collaboration">Project collaboration</option>
              <option value="Freelance inquiry">Freelance inquiry</option>
              <option value="General message">General message</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={5}
              placeholder="Tell me about your project"
            />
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
              {submission.draftUrl && (
                <>
                  {" "}
                  <a href={submission.draftUrl} target="_blank" rel="noreferrer">
                    Open Gmail draft
                  </a>
                  .
                </>
              )}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
