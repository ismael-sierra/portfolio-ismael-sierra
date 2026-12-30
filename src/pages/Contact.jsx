import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  // "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setStatus("sending");

    const date = new Date().toLocaleString("es-ES", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          date: date,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error al enviar el mensaje", error);
      setStatus("error");
    }
  };

  return (
    <section className="contact-section">
      <h2 className="contact-title">Contacto</h2>

      <div aria-live="polite">
        {status === "success" && (
          <p className="contact-success">
            ¡Gracias por tu mensaje! Te responderé pronto.
          </p>
        )}
        {status === "error" && (
          <p className="contact-error">
            No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbeme a{" "}
            <a href="mailto:ismaelsierravega2003@gmail.com">
              ismaelsierravega2003@gmail.com
            </a>
            .
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Mensaje</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit" className="contact-button" disabled={sending}>
          {sending ? "Enviando…" : "Enviar mensaje"}
        </button>
      </form>
    </section>
  );
}

export default Contact;
