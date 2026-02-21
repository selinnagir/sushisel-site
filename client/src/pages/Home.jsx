import { NavLink } from "react-router-dom";

const colors = {
  anthracite: "rgb(25,25,25)",
  wood: "#A68064",
  red: "#8B0000",
  cream: "#F8F6F1",
};

export default function Home() {
  const heroVideo = "/photos/anasayfaanimation.mp4";
  const aboutImg = "/photos/anasayfa.jpg";

  const shell = {
    width: "100%",
    minHeight: "100vh",
    background: colors.anthracite,
    color: "white",
  };

  // Section base: tam genişlik (Reservation'da yaptığımız gibi)
  const full = {
    position: "relative",
    left: "50%",
    right: "50%",
    marginLeft: "-50vw",
    marginRight: "-50vw",
    width: "100vw",
  };

  const hero = {
    ...full,
    height: "100vh",
    overflow: "hidden",
  };

  const heroOverlay = {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(900px 500px at 50% 40%, rgba(0,0,0,.10) 0%, rgba(0,0,0,.55) 55%, rgba(0,0,0,.78) 100%)",
  };

  const heroContent = {
    position: "absolute",
    inset: 0,
    display: "grid",
    placeItems: "center",
    padding: "24px 16px",
    textAlign: "center",
  };

  const heroInner = {
    width: "min(980px, 100%)",
    display: "grid",
    gap: 14,
    justifyItems: "center",
  };

  const title = {
    margin: 0,
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(34px, 4.2vw, 64px)",
    letterSpacing: 0.6,
    color: colors.cream,
    textShadow: "0 12px 40px rgba(0,0,0,.55)",
  };

  const sub = {
    margin: 0,
    maxWidth: 760,
    color: "rgba(255,255,255,.88)",
    lineHeight: 1.8,
    fontSize: "clamp(14px, 1.6vw, 18px)",
    textShadow: "0 12px 40px rgba(0,0,0,.55)",
  };

  const ctaRow = {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 8,
  };

  const btn = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px 18px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,.18)",
    background: colors.red,
    color: "white",
    fontWeight: 900,
    textDecoration: "none",
    cursor: "pointer",
  };

  const btnGhost = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px 18px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,.18)",
    background: "rgba(0,0,0,.18)",
    color: "white",
    fontWeight: 900,
    textDecoration: "none",
    cursor: "pointer",
  };

  const scrollHint = {
    position: "absolute",
    left: "50%",
    bottom: 18,
    transform: "translateX(-50%)",
    fontSize: 12,
    letterSpacing: 2,
    color: "rgba(255,255,255,.70)",
    textTransform: "uppercase",
    display: "grid",
    gap: 6,
    justifyItems: "center",
    userSelect: "none",
  };

  const chevron = {
    width: 22,
    height: 22,
    border: "1px solid rgba(255,255,255,.22)",
    borderRadius: 99,
    display: "grid",
    placeItems: "center",
    background: "rgba(0,0,0,.12)",
    backdropFilter: "blur(6px)",
  };

  // ABOUT SECTION
  const about = {
    ...full,
    padding: "26px 16px 34px",
    boxSizing: "border-box",
    background: colors.anthracite,
  };

  const aboutGrid = {
    width: "min(1200px, 100%)",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.08fr 0.92fr",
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
    backgroundImage: `url(${aboutImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const blurRight = {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: "58%",
    backdropFilter: "blur(16px)",
    background:
      "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.28) 35%, rgba(0,0,0,.62) 100%)",
  };

  const aboutTextWrap = {
    ...card,
    padding: 18,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    justifyContent: "center",
  };

  const slogan = {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    borderRadius: 999,
    padding: "10px 14px",
    border: "1px solid rgba(255,255,255,.16)",
    background: "rgba(0,0,0,.18)",
    width: "fit-content",
    color: "rgba(255,255,255,.90)",
    fontSize: 12,
    letterSpacing: 1.6,
    textTransform: "uppercase",
  };

  const dot = {
    width: 8,
    height: 8,
    borderRadius: 99,
    background: colors.wood,
    display: "inline-block",
  };

  const aboutText = {
    margin: 0,
    color: "rgba(255,255,255,.90)",
    lineHeight: 1.85,
    fontSize: 16,
  };

  const aboutText2 = {
    margin: 0,
    color: "rgba(255,255,255,.85)",
    lineHeight: 1.85,
    fontSize: 16,
  };

  return (
    <div style={shell}>
      {/* HERO VIDEO */}
      <section style={hero}>
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            filter: "saturate(1.05) contrast(1.05)",
          }}
        />
        <div style={heroOverlay} />

        <div style={heroContent}>
          <div style={heroInner}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                borderRadius: 999,
                padding: "10px 14px",
                border: "1px solid rgba(255,255,255,.16)",
                background: "rgba(0,0,0,.18)",
                backdropFilter: "blur(8px)",
                color: "rgba(255,255,255,.90)",
                fontSize: 12,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: 99, background: colors.wood, display: "inline-block" }} />
              Sushisel
            </div>

            <h1 style={title}>Sade. Derin. Özenli.</h1>

            <p style={sub}>
              Uzak Doğu mutfağının dingin ritminden ilham alan bir lezzet yolculuğu.
              Her tabakta dengeyi, özeni ve doğallığı öne çıkarırız.
            </p>

            <div style={ctaRow}>
              <NavLink to="/reservation" style={btn}>
                Rezervasyon
              </NavLink>
              <a
                href="#about"
                style={btnGhost}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Aşağı İndir
              </a>
            </div>
          </div>
        </div>

        <div style={scrollHint}>
          KAYDIRIN
          <div style={chevron}>
            <span style={{ transform: "translateY(1px)", opacity: 0.9 }}>⌄</span>
          </div>
        </div>
      </section>

            {/* ABOUT (full width image + right half blur + text on blur) */}
      <section id="about" style={{
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        width: "100vw",
        minHeight: "100vh",
        overflow: "hidden",
      }}>
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${aboutImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            filter: "saturate(1.05) contrast(1.05)",
            transform: "scale(1.02)",
          }}
        />

        {/* Soft dark overlay to make text readable (no anthracite block) */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.18) 45%, rgba(0,0,0,.10) 100%)"
        }} />

        {/* Right half blur layer */}
        <div style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: "54%",
          backdropFilter: "blur(18px)",
          background: "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.18) 22%, rgba(0,0,0,.45) 65%, rgba(0,0,0,.55) 100%)",
          borderLeft: "1px solid rgba(255,255,255,.10)",
        }} />

        {/* Content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            minHeight: "100vh",
            width: "min(1200px, 100%)",
            margin: "0 auto",
            padding: "28px 16px",
            boxSizing: "border-box",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
          }}
          className="home-about"
        >
          {/* Left empty to keep image visible */}
          <div />

          {/* Right text on blur */}
          <div style={{
            padding: 18,
            borderRadius: 18,
            border: "1px solid rgba(255,255,255,.12)",
            background: "rgba(255,255,255,.04)",
            boxShadow: "0 18px 60px rgba(0,0,0,.35)",
          }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 999,
              padding: "10px 14px",
              border: "1px solid rgba(255,255,255,.16)",
              background: "rgba(0,0,0,.18)",
              color: "rgba(255,255,255,.90)",
              fontSize: 12,
              letterSpacing: 1.6,
              textTransform: "uppercase",
              width: "fit-content",
              marginBottom: 12,
            }}>
              <span style={{ width: 8, height: 8, borderRadius: 99, background: colors.wood, display: "inline-block" }} />
              Özenle
            </div>

            <p style={{ margin: 0, color: "rgba(255,255,255,.92)", lineHeight: 1.85, fontSize: 16 }}>
              Sushisel, Uzak Doğu mutfağının sade ama derin felsefesinden ilham alan bir lezzet yolculuğu.
              Bizim için sushi sadece bir yemek değil; denge, özen ve ritim demek.
              Her tabakta malzemenin doğallığına saygı duyar, gereksiz hiçbir şeyi büyütmeden asıl lezzeti öne çıkarırız.
            </p>

            <p style={{ margin: "14px 0 0", color: "rgba(255,255,255,.88)", lineHeight: 1.85, fontSize: 16 }}>
              Japon ve Uzak Doğu kültüründe “ustalık” çoğu zaman küçük detaylarda saklıdır: pirincin kıvamı,
              kesimin doğruluğu, tazeliğin korunması, sunumun dinginliği… Sushisel’de biz de aynı anlayışla hareket ediyoruz.
              Hijyen, düzen ve kalite bizim için bir seçenek değil; her gün yeniden kurduğumuz bir standart.
            </p>

            <p style={{ margin: "14px 0 0", color: "rgba(255,255,255,.88)", lineHeight: 1.85, fontSize: 16 }}>
              Menümüzde klasik dokunuşların yanında modern yorumlara da yer veriyoruz. Çünkü iyi lezzet,
              hem geleneği taşıyabilir hem de yeniliğe açık olabilir. Misafirlerimizin her ziyaretinde kendini iyi hissedeceği
              bir atmosfer kurmak, bizim için en az tabakların lezzeti kadar önemli.
            </p>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .home-about{
              grid-template-columns: 1fr !important;
              align-content: center !important;
            }
            .home-about > div:first-child{
              display: none !important;
            }
          }
        `}</style>
      </section>
    </div>
  );
}



