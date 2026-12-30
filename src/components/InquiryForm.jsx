import { useRef, useState } from "react";
import {
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  LoaderCircle,
  Mail,
  MessageSquare,
  Send,
  User,
} from "lucide-react";

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
const fields = [
  {
    name: "name",
    label: "Full Name",
    icon: User,
    autoComplete: "name",
    maxLength: 90,
  },
  {
    name: "email",
    label: "Email Address",
    icon: Mail,
    type: "email",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    name: "subject",
    label: "Project Type",
    icon: BriefcaseBusiness,
    options: [
      "Web Development",
      "Mobile Development",
      "SaaS Development",
      "Backend & APIs",
      "Graphic Design",
      "Other",
    ],
  },
  {
    name: "budget",
    label: "Budget Range (Optional)",
    icon: CircleDollarSign,
    required: false,
    maxLength: 80,
  },
  {
    name: "message",
    label: "Project Description",
    icon: MessageSquare,
    rows: 5,
    maxLength: 3000,
  },
];

function Field({ field, error }) {
  const { name, label, icon: Icon, options, required = true, ...rest } = field;
  const Control = options ? "select" : rest.rows ? "textarea" : "input";
  return (
    <div className="inquiry-field">
      <label>
        <Icon aria-hidden />
        <Control
          {...rest}
          name={name}
          required={required}
          defaultValue=""
          placeholder={options ? undefined : " "}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        >
          {options && [
            <option key="" disabled value="" />,
            ...options.map((value) => <option key={value}>{value}</option>),
          ]}
        </Control>
        <span>{label}</span>
        {options && <ChevronDown aria-hidden />}
      </label>
      {error && <small id={`${name}-error`}>{error}</small>}
    </div>
  );
}

function validate(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!data.subject) errors.subject = "Choose a project type.";
  if (!data.message.trim())
    errors.message = "Describe the project you have in mind.";
  return errors;
}

export default function InquiryForm({ email, phase, setPhase, reduced }) {
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const busy = useRef(false);
  const sending = phase === "sending";
  function edit(event) {
    if (busy.current) return;
    const name = event.target.name;
    if (errors[name]) setErrors({ ...errors, [name]: null });
    setFeedback("");
    const form = event.currentTarget;
    setPhase(
      fields.some((field) => form.elements.namedItem(field.name).value.trim())
        ? "writing"
        : "idle",
    );
  }
  async function submit(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    const data = Object.fromEntries(body);
    if (data._gotcha) return;
    const invalid = validate(data);
    if (!form.elements.email.validity.valid)
      invalid.email = "Enter a valid email address.";
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      form.elements.namedItem(first).focus();
      return;
    }
    if (!endpoint) {
      const draft = [
        data.message,
        data.budget && `Budget: ${data.budget}`,
        data.name,
        data.email,
      ]
        .filter(Boolean)
        .join("\n\n");
      setFeedback(
        "Send the draft in your email app. If it didn’t open, email me directly.",
      );
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(draft)}`;
      return;
    }
    busy.current = true;
    setPhase("sending");
    setFeedback("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
        signal: controller.signal,
        redirect: "error",
      });
      if (!response.ok) throw new Error("Rejected");
      const result = await response.json();
      if (
        !(result?.ok === true || result?.success === true) ||
        result.error ||
        result.errors?.length ||
        result.ok === false ||
        result.success === false
      )
        throw new Error("Not accepted");
      form.reset();
      setPhase("sent");
      setFeedback("Message received. Thank you for getting in touch!");
    } catch {
      setPhase("error");
      setFeedback(
        "I couldn’t confirm delivery. Your message is still here. Try again or email me directly.",
      );
    } finally {
      clearTimeout(timer);
      busy.current = false;
    }
  }
  function attract(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.025}px,${(event.clientY - rect.top - rect.height / 2) * 0.12}px)`;
  }
  return (
    <form onSubmit={submit} onChange={edit} noValidate aria-busy={sending}>
      <h3>
        Tell me about your project<b>.</b>
      </h3>
      <fieldset disabled={sending}>
        <input
          className="contact-trap"
          tabIndex={-1}
          aria-hidden
          name="_gotcha"
          autoComplete="off"
        />
        {fields.map((field) => (
          <Field key={field.name} field={field} error={errors[field.name]} />
        ))}
      </fieldset>
      <button
        className="inquiry-send"
        type="submit"
        disabled={sending}
        onPointerMove={attract}
        onPointerLeave={(event) =>
          event.currentTarget.style.removeProperty("transform")
        }
      >
        {sending ? (
          <>
            Sending… <LoaderCircle className="animate-spin" />
          </>
        ) : (
          <>
            Send Message <Send />
          </>
        )}
      </button>
      <div className="inquiry-feedback" role="status" data-state={phase}>
        {phase === "sent" && <Check size={18} />}
        {feedback ||
          (!endpoint && "Opens a draft in your email app for you to send.")}
      </div>
    </form>
  );
}
