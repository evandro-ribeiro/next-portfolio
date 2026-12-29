import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact">
      <p className="eyebrow">Contato</p>
      <h2>
        Vamos conversar<span>?</span>
      </h2>
      <a
        className="primary"
        id="contact-whatsapp-btn"
        href="https://wa.me/5544999561963"
        target="_blank"
        rel="noopener noreferrer"
      >
        Chamar no WhatsApp <ArrowUpRight size={20} />
      </a>
    </section>
  );
}
