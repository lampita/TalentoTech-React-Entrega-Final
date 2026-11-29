import {
  Instagram,
  Facebook,
  TwitterX,
  Youtube,
  Whatsapp,
} from "react-bootstrap-icons";

function RedesSociales() {
  return (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <Instagram size={24} color="#E1306C" />
      </a>

      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
      >
        <Facebook size={24} color="#1877F2" />
      </a>

      <a
        href="https://x.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="X (Twitter)"
      >
        <TwitterX size={24} color="#ffffff" />
      </a>

      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
      >
        <Youtube size={24} color="#FF0000" />
      </a>

      <a
        href="https://wa.me"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <Whatsapp size={24} color="#25D366" />
      </a>
    </div>
  );
}

export default RedesSociales;
