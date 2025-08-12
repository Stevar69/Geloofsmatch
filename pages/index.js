export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", fontFamily: "system-ui, Arial" }}>
      <h1 style={{ marginBottom: 8 }}>Geloofsmatch</h1>
      <p style={{ opacity: 0.8 }}>
        Welkom! Dit is de start van onze datingsite. Hier komt straks inschrijven, profielen en chat.
      </p>
      <div style={{ marginTop: 20, padding: 16, border: "1px solid #e5e7eb", borderRadius: 12 }}>
        <b>Status:</b> eerste deploy met Next.js werkt ✔️
      </div>
    </main>
  );
}
