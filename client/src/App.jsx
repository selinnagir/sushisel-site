import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import Reservation from "./pages/Reservation.jsx";
import Career from "./pages/Career.jsx";
import Contact from "./pages/Contact.jsx";

const colors = {
  anthracite: "rgb(25,25,25)",
  wood: "#A68064",
  red: "#8B0000",
  cream: "#F8F6F1",
};

const MENU_URL = "https://suitable.live/intent/GF39zMRmOv6Xs1wP65CA";

function LinkItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to} onClick={onClick} style={({ isActive }) => ({
        padding: "10px 14px",
        borderRadius: 999,
        fontSize: 14,
        textDecoration: "none",
        display: "inline-block",
        color: isActive ? colors.cream : "rgba(255,255,255,.78)",
        background: isActive ? "rgba(255,255,255,.10)" : "transparent",
        border: "1px solid rgba(255,255,255,.12)",
        transition: "transform .12s ease, background .12s ease, color .12s ease",
        whiteSpace: "nowrap",
      })}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,.08)";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        // NavLink active durumunu bozmamak için inline reset yerine sadece transform resetliyoruz
        e.currentTarget.style.transform = "translateY(0px)";
      }}
    >
      {children}
    </NavLink>
  );
}

function Brand() {
  return (
    <NavLink
      to="/"
      style={{
        display: "flex",
        alignItems: "center",
        textDecoration: "none",
        gap: 12,
        minWidth: 180,
      }}
      aria-label="Sushisel Ana Sayfa"
    >
      <img
        src="/photos/sushisellogo.png"
        alt="Sushisel"
        style={{
          height: 44,
          width: 170,
          objectFit: "contain",
          display: "block",
          background: "transparent",
          padding: 0,
          border: "none",
          boxShadow: "none",
        }}
      />
    </NavLink>
  );
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: colors.anthracite, color: "white" }}>
      <div style={{ width: "100%", margin: 0, padding: 0 }}>
        {/* NAVBAR */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 0",
            borderBottom: "1px solid rgba(255,255,255,.10)",
          }}
        >
          <Brand />

          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            <LinkItem to="/">Anasayfa</LinkItem>
            <LinkItem to="#" onClick={(e) => { e.preventDefault(); window.open(MENU_URL, "_blank", "noopener,noreferrer"); }}>Menü</LinkItem>
            <LinkItem to="/reservation">Rezervasyon</LinkItem>
            <LinkItem to="/career">Kariyer</LinkItem>
            <LinkItem to="/contact">İletişim</LinkItem>
          </div>
        </div>

        {/* PAGE */}
        <div style={{ paddingTop: 12 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        

<div style={{ padding: '24px 0', textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,.55)' }}>
  Site by{' '}
  <a href='https://www.linkedin.com/in/selin-a%C4%9F%C4%B1r-3189962a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' target='_blank' rel='noreferrer' style={{ color: 'rgba(255,255,255,.75)', textDecoration: 'underline', textUnderlineOffset: 4 }}>Selin Ağır</a>
</div>
</div>
      </div>
    </div>
  );
}














