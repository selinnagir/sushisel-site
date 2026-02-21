import { useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5123";

const colors = {
  anthracite: "rgb(25,25,25)",
  wood: "#A68064",
  red: "#8B0000",
  cream: "#F8F6F1",
};

function Field({ label, children, style }) {
  return (
    <label style={{ display: "block", ...style }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: "rgba(255,255,255,.85)" }}>
        {label}
      </div>
      {children}
    </label>
  );
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block" }}
    >
      <path d="M19.11 17.41c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.33-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.46h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.26 0 1.33.98 2.62 1.12 2.8.14.18 1.93 2.95 4.67 4.13.65.28 1.15.45 1.55.57.65.21 1.25.18 1.72.11.52-.08 1.6-.65 1.82-1.29.23-.64.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32z" />
      <path d="M26.78 5.22C24.02 2.46 20.35.94 16.45.94 8.63.94 2.27 7.3 2.27 15.12c0 2.5.65 4.94 1.89 7.09L2 30l7.99-2.1c2.1 1.15 4.46 1.75 6.86 1.75h.01c7.82 0 14.18-6.36 14.18-14.18 0-3.79-1.48-7.36-4.26-10.25zm-9.93 22.01h-.01c-2.12 0-4.2-.57-6.01-1.65l-.43-.25-4.74 1.25 1.27-4.62-.28-.47c-1.18-1.86-1.81-4.01-1.81-6.22 0-6.44 5.24-11.68 11.68-11.68 3.12 0 6.06 1.21 8.27 3.42 2.21 2.21 3.42 5.15 3.42 8.27 0 6.44-5.24 11.68-11.37 11.95z" />
    </svg>
  );
}

export default function Reservation() {
  const whatsappPhone = "+90 543 910 8100";

  const whatsappLink = useMemo(() => {
    const digits = whatsappPhone.replace(/\D/g, "");
    const msg = encodeURIComponent("Merhaba! Rezervasyon yapmak istiyorum.");
    return `https://wa.me/${digits}?text=${msg}`;
  }, [whatsappPhone]);

  const [f, setF] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    people: 2,
    note: "",
  });

  const [loading, setLoading] = useState(false);
  const [okMsg, setOkMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const onChange = (key) => (e) => setF((p) => ({ ...p, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setOkMsg("");
    setErrMsg("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name,
          phone: f.phone,
          date: f.date,
          time: f.time,
          people: Number(f.people),
          note: f.note,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Rezervasyon gönderilemedi.");
      }

      setOkMsg("Rezervasyonunuz alındı. En kısa sürede dönüş yapacağız 💛");
      setF({ name: "", phone: "", date: "", time: "", people: 2, note: "" });
    } catch (err) {
      setErrMsg(err?.message || "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  }

  const card = {
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,.12)",
    background: "rgba(0,0,0,.35)",
    overflow: "hidden",
    backdropFilter: "blur(6px)",
  };

  const input = {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,.18)",
    outline: "none",
    background: colors.wood,
    color: "white",
    boxSizing: "border-box",
  };

  const btnPrimary = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,.18)",
    background: colors.red,
    color: "white",
    fontWeight: 800,
    cursor: loading ? "not-allowed" : "pointer",
    opacity: loading ? 0.75 : 1,
  };

  const btnWhatsApp = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,.18)",
    background: "#25D366",
    color: "white",
    fontWeight: 900,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  };

  const titleStyle = {
    margin: 0,
    color: colors.wood,
    letterSpacing: 0.6,
    fontFamily: "'Playfair Display', serif",
    fontWeight: 700,
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: "url(/photos/reservation-hero.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.65))",
          padding: "28px 16px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        {/* Page container */}
        <div style={{ width: "min(1100px, 100%)" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr .9fr",
              gap: 16,
              alignItems: "start",
            }}
          >
            {/* FORM */}
            <div style={{ ...card, padding: 16 }}>
              <h1 style={{ ...titleStyle, fontSize: 28 }}>Rezervasyon</h1>

              <p style={{ marginTop: 8, marginBottom: 14, color: "rgba(255,255,255,.80)" }}>
                Bilgileri doldur, rezervasyon isteğin mail olarak bize gelsin.
              </p>

              <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
                <Field label="Ad Soyad">
                  <input
                    value={f.name}
                    onChange={onChange("name")}
                    placeholder="Örn: Selin Ağır"
                    style={input}
                    required
                  />
                </Field>

                <Field label="Telefon">
                  <input
                    value={f.phone}
                    onChange={onChange("phone")}
                    placeholder="Örn: 05xx xxx xx xx"
                    style={input}
                    required
                  />
                </Field>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <Field label="Tarih">
                    <input type="date" value={f.date} onChange={onChange("date")} style={input} required />
                  </Field>

                  <Field label="Saat">
                    <input type="time" value={f.time} onChange={onChange("time")} style={input} required />
                  </Field>
                </div>

                {/* Kişi sayısı + Not alt alta, ekstra boşluk yok */}
                <Field label="Kişi Sayısı" style={{ marginBottom: 0 }}>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={f.people}
                    onChange={onChange("people")}
                    style={input}
                    required
                  />
                </Field>

                <Field label="Not (opsiyonel)" style={{ marginTop: 0 }}>
                  <textarea
                    value={f.note}
                    onChange={onChange("note")}
                    placeholder="Örn: Pencere kenarı olursa seviniriz"
                    rows={4}
                    style={{ ...input, resize: "vertical" }}
                  />
                </Field>

                {okMsg ? (
                  <div
                    style={{
                      padding: 12,
                      borderRadius: 14,
                      background: "rgba(0,128,0,.20)",
                      border: "1px solid rgba(0,255,0,.18)",
                    }}
                  >
                    {okMsg}
                  </div>
                ) : null}

                {errMsg ? (
                  <div
                    style={{
                      padding: 12,
                      borderRadius: 14,
                      background: "rgba(139,0,0,.20)",
                      border: "1px solid rgba(255,255,255,.14)",
                    }}
                  >
                    {errMsg}
                  </div>
                ) : null}

                <button type="submit" style={btnPrimary} disabled={loading}>
                  {loading ? "Gönderiliyor..." : "Rezervasyon Oluştur"}
                </button>
              </form>
            </div>

            {/* SIDE */}
            <div style={{ ...card, padding: 16 }}>
              <h2 style={{ ...titleStyle, fontSize: 22 }}>Hızlı İletişim</h2>

              <p style={{ marginTop: 10, color: "rgba(255,255,255,.80)", lineHeight: 1.6 }}>
                WhatsApp üzerinden de yazabilirsin.
              </p>

              <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
                <a href={whatsappLink} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                  <button type="button" style={btnWhatsApp}>
                    <WhatsAppIcon />
                    WhatsApp’tan Yaz
                  </button>
                </a>

                <div
                  style={{
                    padding: 12,
                    borderRadius: 14,
                    background: "rgba(255,255,255,.06)",
                    border: "1px solid rgba(255,255,255,.10)",
                  }}
                >
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,.75)" }}>WhatsApp</div>
                  <div style={{ marginTop: 6, fontWeight: 800 }}>{whatsappPhone}</div>
                </div>
              </div>

              <div style={{ marginTop: 12, fontSize: 12, color: "rgba(255,255,255,.65)" }}>
                Form gönderimi mail olarak <b>info@sushisel.com</b> adresine düşer.
              </div>
            </div>
          </div>

          {/* Mobilde iki kolonu alt alta düşürmek istersen:
              Basitçe CSS media query ile gridTemplateColumns: "1fr" yaparız.
          */}
        </div>
      </div>
    </div>
  );
}


