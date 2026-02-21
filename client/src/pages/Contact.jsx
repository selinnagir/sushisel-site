import { useMemo } from "react";
import { NavLink } from "react-router-dom";

const colors = {
  anthracite: "rgb(25,25,25)",
  wood: "#A68064",
  red: "#8B0000",
  cream: "#F8F6F1",
};

export default function Contact() {
  const address = "Osmaniye, Ankara Cd. No:32, 81650 Akçakoca/Düzce";
  const mapsLink = "https://maps.app.goo.gl/HeSN6bGaAuutx3bp6";
  const phoneDisplay = "+90 543 910 8100";

  // Embed için (direkt app.goo.gl embed olmuyor, bu yüzden güvenli yol: query ile embed)
  const mapsEmbed = useMemo(() => {
    const q = encodeURIComponent(address);
    return `https://www.google.com/maps?q=${q}&output=embed`;
  }, [address]);

  const shell = {
    minHeight: "100vh",
    width: "100%",
    background: colors.anthracite,
    padding: "28px 16px",
    boxSizing: "border-box",
    display: "flex",
    justifyContent: "center",
  };

  const container = {
    width: "min(1200px, 100%)",
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: 18,
    alignItems: "stretch",
  };

  const card = {
    borderRadius: 22,
    border: "1px solid rgba(255,255,255,.14)",
    background: "rgba(0,0,0,.14)",
    overflow: "hidden",
    boxShadow: "0 16px 50px rgba(0,0,0,.35)",
  };

  const left = {
    ...card,
    position: "relative",
    minHeight: 520,
    backgroundImage: "url(/photos/iletisim.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  // Görselin metne bakan tarafı blur (sağ tarafa blur gradient)
  const blurPanel = {
    position: "absolute",
    inset: 0,
    display: "grid",
    gridTemplateColumns: "1fr",
    pointerEvents: "none",
  };

  const blurRight = {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: "58%",
    backdropFilter: "blur(14px)",
    background:
      "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.30) 35%, rgba(0,0,0,.62) 100%)",
  };

  const pill = {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    borderRadius: 999,
    padding: "10px 14px",
    border: "1px solid rgba(255,255,255,.18)",
    background: "rgba(0,0,0,.18)",
    backdropFilter: "blur(8px)",
    width: "fit-content",
  };

  const h1 = {
    margin: 0,
    fontFamily: "'Playfair Display', serif",
    fontSize: 44,
    letterSpacing: 0.6,
    color: colors.cream,
    textShadow: "0 8px 30px rgba(0,0,0,.55)",
  };

  const sub = {
    margin: 0,
    maxWidth: 520,
    color: "rgba(255,255,255,.88)",
    lineHeight: 1.7,
    textShadow: "0 8px 30px rgba(0,0,0,.55)",
  };

  const btn = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "12px 16px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,.18)",
    background: colors.red,
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
    textDecoration: "none",
  };

  const btnGhost = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "12px 16px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,.20)",
    background: "rgba(0,0,0,.20)",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
    textDecoration: "none",
  };

  const right = {
    ...card,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  };

  const title = {
    margin: 0,
    fontFamily: "'Playfair Display', serif",
    fontSize: 28,
    color: colors.wood,
    letterSpacing: 0.4,
  };

  const label = { fontSize: 12, color: "rgba(255,255,255,.70)" };
  const value = { fontSize: 15, fontWeight: 800, color: "white", lineHeight: 1.5 };

  const mapWrap = {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,.14)",
    background: "rgba(255,255,255,.05)",
    minHeight: 320,
  };

  const map = {
    width: "100%",
    height: "100%",
    border: 0,
    display: "block",
  };

  const actions = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginTop: 4,
  };

  return (
    <div style={shell}>
      <div className="contact-grid" style={container}>
        {/* SOL: Görsel + blur (yazı blur'un içinde) */}
        <div className="contact-left" style={left}>
          <div style={blurPanel}>
            <div style={blurRight} />

            {/* Okunurluk için ekstra karartı */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                bottom: 0,
                width: "58%",
                background: "rgba(0,0,0,.22)",
              }}
            />

            {/* TAMAMEN BLUR KISMINDA içerik */}
            <div
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                bottom: 18,
                width: "calc(58% - 36px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: 12,
                color: "white",
                pointerEvents: "auto",
              }}
            >
              <div style={pill}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 99,
                    background: colors.wood,
                    display: "inline-block",
                  }}
                />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,.88)" }}>
                  Sushisel • İletişim
                </span>
              </div>

              <h1 style={h1}>İletişim</h1>

              <p style={sub}>
                Bize kolayca ulaş. Adres ve harita bağlantısı hazır. İstersen direkt
                rezervasyon sayfasına da geçebilirsin.
              </p>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href={mapsLink} target="_blank" rel="noreferrer" style={btnGhost}>
                  Haritada Aç
                </a>

                <NavLink to="/reservation" style={btn}>
                  Rezervasyona Git
                </NavLink>
              </div>
            </div>
          </div>
        </div>

        {/* SAĞ: Adres + Harita */}
        <div className="contact-right" style={right}>
          <h2 style={title}>Merkez</h2>

          <div>
            <div style={label}>Adres</div>
            <div style={value}>{address}</div>
          </div>

          <div>
            <div style={label}>Telefon</div>
            <div style={value}>{phoneDisplay}</div>
          </div>

          <div style={mapWrap}>
            <iframe
              title="Sushisel Harita"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={map}
            />
          </div>

          <div style={actions}>
            <a href={mapsLink} target="_blank" rel="noreferrer" style={btnGhost}>
              Google Maps
            </a>
            <NavLink to="/reservation" style={btn}>
              Rezervasyon
            </NavLink>
          </div>

          <div style={{ fontSize: 12, color: "rgba(255,255,255,.70)" }}>
            Not: Harita embed’i adres üzerinden gösterilir; “app.goo.gl” linki embed
            olmazsa bile “Google Maps” butonuyla kesin açılır.
          </div>
        </div>
      </div>

      {/* Mobil: harita üstte, görsel altta */}
      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-right { order: 1; }
          .contact-left { order: 2; }
        }
      `}</style>
    </div>
  );
}


