import { useMemo } from "react";

const colors = {
  anthracite: "rgb(25,25,25)",
  wood: "#A68064",
  red: "#8B0000",
  cream: "#F8F6F1",
};

function IconBtn({ title, children }) {
  return (
    <button
      type="button"
      title={title}
      style={{
        width: 44,
        height: 44,
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,.14)",
        background: "rgba(0,0,0,.18)",
        backdropFilter: "blur(10px)",
        display: "grid",
        placeItems: "center",
        color: "white",
        cursor: "default",
      }}
    >
      {children}
    </button>
  );
}

function MailIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" />
    </svg>
  );
}

function StarIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 17.3 18.2 21l-1.6-7 5.4-4.7-7.1-.6L12 2 9.1 8.7 2 9.3 7.4 14l-1.6 7L12 17.3Z" />
    </svg>
  );
}

function SparkIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l1.2 4.3L17.5 8 13.2 9.2 12 13.5 10.8 9.2 6.5 8l4.3-1.7L12 2Zm7 9 1 3.6L23 16l-3 1.4L19 21l-1-3.6L15 16l3-1.4L19 11ZM6 12l.9 3.2L10 16l-3.1.8L6 20l-.9-3.2L2 16l3.1-.8L6 12Z" />
    </svg>
  );
}

function LeafIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.6 3.4C14.8 3 10.2 6 8.1 10.2c-1.9 3.8-1.4 7.7-1.1 9.4.1.6.6 1 1.2 1 2 0 6.1-.3 9.8-3.1 4.2-3.1 6-8.6 2.6-14.1ZM6 21c-.6 0-1-.4-1-1 0-5.5 2.5-9.7 7.6-12.7.5-.3 1.1-.1 1.4.4.3.5.1 1.1-.4 1.4C9.1 11.7 7 15.2 7 20c0 .6-.4 1-1 1Z" />
    </svg>
  );
}

export default function Career() {
  const mail = "info@sushisel.com";
  const mailto = useMemo(() => {
    const subject = encodeURIComponent("Sushisel Kariyer Başvurusu");
    const body = encodeURIComponent("Merhaba,\n\nKariyer başvurusu için bilgilerimi paylaşıyorum:\n\nAd Soyad:\nTelefon:\nPozisyon:\nKısa Not:\n\nTeşekkürler.");
    return `mailto:${mail}?subject=${subject}&body=${body}`;
  }, [mail]);

  const shell = {
    position: "relative",
    width: "100vw",
    minHeight: "100vh",
    left: "50%",
    right: "50%",
    marginLeft: "-50vw",
    marginRight: "-50vw",
    overflow: "hidden",
    backgroundImage: "url(/photos/kariyer-hero.jpeg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  const overlay = {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(1200px 600px at 30% 30%, rgba(0,0,0,.35) 0%, rgba(0,0,0,.60) 55%, rgba(0,0,0,.75) 100%)",
  };

  const contentWrap = {
    position: "relative",
    zIndex: 2,
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "auto 1fr",
    gap: 18,
    alignItems: "center",
    padding: "28px 16px",
    boxSizing: "border-box",
    justifyContent: "center",
  };

  const rail = {
    display: "grid",
    gap: 10,
    alignSelf: "start",
    position: "sticky",
    top: 18,
  };

  const card = {
    width: "min(980px, 100%)",
    borderRadius: 22,
    border: "1px solid rgba(255,255,255,.14)",
    background: "rgba(0,0,0,.18)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 18px 60px rgba(0,0,0,.40)",
    padding: 22,
  };

  const pill = {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    borderRadius: 999,
    padding: "10px 14px",
    border: "1px solid rgba(255,255,255,.16)",
    background: "rgba(0,0,0,.18)",
    width: "fit-content",
    color: "rgba(255,255,255,.85)",
    fontSize: 12,
  };

  const h1 = {
    margin: "10px 0 10px",
    fontFamily: "'Playfair Display', serif",
    fontSize: 56,
    lineHeight: 1.05,
    letterSpacing: 0.6,
    color: colors.wood,
    textShadow: "0 10px 30px rgba(0,0,0,.55)",
  
    textAlign: "center",
  };

  const text = {
    margin: 0,
    color: "rgba(255,255,255,.90)",
    lineHeight: 1.75,
    fontSize: 16,
    maxWidth: 880,
  
    textAlign: "center",
    marginLeft: "auto",
    marginRight: "auto",
  };

  const bullets = {
    marginTop: 14,
    display: "grid",
    gap: 10,
    color: "rgba(255,255,255,.92)",
    fontSize: 16,
    lineHeight: 1.6,
  
    justifyItems: "center",
    textAlign: "center",
  };

  const bulletItem = {
    display: "flex",
    gap: 10,
    alignItems: "flex-start",
  
    justifyContent: "center",
    textAlign: "center",
  };

  const dot = {
    width: 9,
    height: 9,
    borderRadius: 99,
    marginTop: 7,
    background: colors.wood,
    boxShadow: "0 0 0 4px rgba(166,128,100,.16)",
    flex: "0 0 auto",
  };

  const actions = {
    marginTop: 18,
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    alignItems: "center",
  
    justifyContent: "center",
  };

  const btnPrimary = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "12px 16px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,.18)",
    background: colors.red,
    color: "white",
    fontWeight: 900,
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
    border: "1px solid rgba(255,255,255,.18)",
    background: "rgba(0,0,0,.18)",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
    textDecoration: "none",
  };

  const mailChip = {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 14px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,.18)",
    background: "rgba(255,255,255,.06)",
    color: "rgba(255,255,255,.92)",
    fontWeight: 800,
  };

  return (
    <div style={shell}>
      <div style={overlay} />

      <div style={contentWrap} className="career-wrap">
        {/* ICON RAIL */}
        <div style={rail} className="career-rail" aria-hidden="true">
          <IconBtn title="Özen"><StarIcon /></IconBtn>
          <IconBtn title="Titizlik"><SparkIcon /></IconBtn>
          <IconBtn title="Takım"><LeafIcon /></IconBtn>
          <IconBtn title="İletişim"><MailIcon /></IconBtn>
        </div>

        {/* CONTENT */}
        <div style={card}>
          <div style={pill}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: colors.wood, display: "inline-block" }} />
            Sushisel • Kariyer
          </div>

          <h1 style={h1}>Kariyer</h1>

          <p style={text}>
            Sushisel’de işini sahiplenen insanlarla çalışmayı seviyoruz. Bizim için lezzet kadar önemli bir şey varsa o da özen:
            hazırlıktan sunuma, hijyenden misafir iletişimine kadar her adımda detaylar fark yaratır.
          </p>

          <div style={bullets}>
            <div style={bulletItem}><span style={dot} /> “İyi” ile yetinmeyip daha iyisini arıyorsan,</div>
            <div style={bulletItem}><span style={dot} /> İşini düzenli, dikkatli ve temiz yapmayı önemsiyorsan,</div>
            <div style={bulletItem}><span style={dot} /> Takım çalışmasını seviyor ve yoğun tempoda sakin kalabiliyorsan,</div>
            <div style={bulletItem}><span style={dot} /> Burada kendini geliştirebileceğin bir yer bulacaksın.</div>
          </div>

          <p style={{ ...text, marginTop: 14 }}>
            Titizlik bizde “fazladan çaba” değil, standarttır. Başvurunu bekliyoruz—belki bir sonraki güzel servis senin.
          </p>

          <div style={actions}>
            <a href={mailto} style={btnPrimary}>
              <MailIcon />
              Başvur (Mail Gönder)
            </a>

            <span style={mailChip}>
              <MailIcon />
              {mail}
            </span>

            <a href={mailto} style={btnGhost}>
              Mail Uygulamasını Aç
            </a>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 900px) {
          .career-wrap{
            grid-template-columns: 1fr !important;
            align-items: start !important;
          }
          .career-rail{
            position: relative !important;
            top: 0 !important;
            display: flex !important;
            gap: 10px !important;
            justify-content: center !important;
            margin-bottom: 10px !important;
          }
        }
      `}</style>
    </div>
  );
}



