// Komponen footer aplikasi yang memuat navigasi informasi, tautan sosial media, dan hak cipta.
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Identitas brand dan tagline */}
        <div>
          <p className="footer__logo">Ovelia</p>
          <p className="footer__tagline">Bringing premium, cafe-quality bakes to your daily moments.</p>
        </div>

        {/* Tautan kebijakan dan informasi */}
        <div>
          <h4>Links</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Shipping Info</a>
        </div>

        {/* Tautan media sosial dan kontak eksternal */}
        <div>
          <h4>Connect</h4>
          <a href="https://www.instagram.com/oveliabakes?utm_source=ig_web_button_share_sheet&obrf=ZDNlZDc0MzIxNw==" target="_blank"rel="noopener noreferrer">Instagram</a>
          <a href="https://wa.me/6285720712498?text=Halo Ovelia, saya mau pesan kue." target="_blank"rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>

      <p className="footer__copy">© 2026 Ovelia Bakes. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
