import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { Copy, ArrowUpRight } from "lucide-react";
import { GITHUB_URL } from "../data/projects";
import { Label, Reveal } from "./Shared";

const email = "houssamelarsaoui@gmail.com";
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
export default function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
    } catch {
      setStatus("Select the address above to copy it manually.");
    }
  }
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const data = Object.fromEntries(fields);
    if (Object.values(data).some((value) => !value.trim())) {
      setStatus("Please fill in all fields.");
      return;
    }
    if (endpoint) {
      setSending(true);
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: fields,
        });
        if (!response.ok) throw new Error("Submission failed");
        setStatus("Message sent. Thank you!");
        form.reset();
      } catch {
        setStatus("Message not sent. Please try again or email me directly.");
      } finally {
        setSending(false);
      }
      return;
    }
    const body = `${data.message.trim()}\n\n${data.name.trim()}\n${data.email}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(data.subject.trim())}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Send the draft in your email app. If it didn’t open, use the address above.",
    );
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <Label>Contact</Label>
        <Reveal>
          <h2>
            Let’s Build Something Amazing<b>.</b>
          </h2>
        </Reveal>
        <div className="contact-grid">
          <div>
            <div className="flex items-center gap-2">
              <a href={`mailto:${email}`}>{email} ↗</a>
              <button aria-label="Copy email" onClick={copy}>
                <Copy size={18} />
              </button>
            </div>
            <div className="actions">
              <a href={GITHUB_URL}>
                <FaGithub /> GitHub
              </a>
              <a href="tel:0614351030">0614351030</a>
            </div>
          </div>
          <form onSubmit={submit}>
            <label>
              Name
              <input required name="name" autoComplete="name" maxLength={90} />
            </label>
            <label>
              Email
              <input required type="email" name="email" autoComplete="email" />
            </label>
            <label>
              Subject
              <input required name="subject" maxLength={120} />
            </label>
            <label>
              Message
              <textarea name="message" rows="3" maxLength={1200} required />
            </label>
            <button disabled={sending} className="cta">
              {sending
                ? "Sending…"
                : endpoint
                  ? "Send message"
                  : "Open email draft"}{" "}
              <ArrowUpRight />
            </button>
          </form>
        </div>
        <p role="status">{status}</p>
        <div className="credits">
          <span>© {new Date().getFullYear()} Houssam Elarsaoui</span>
          <a href="#home">Back to top ↑</a>
        </div>
        <div aria-hidden className="signature">
          HOUSSAM
        </div>
      </div>
    </footer>
  );
}
