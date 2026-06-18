const effects = {
    velvetCard: "0px 18px 48px -16px rgba(0,0,0,0.70)",
    softGlow: "0px 0px 80px 0px rgba(101,17,31,0.35)",
    glassVeilBg: "rgba(5,5,5,0.55)",
    glassVeilBlur: "blur(20px)",
}

const effectDefs = [
    {
        id: "velvet-card",
        name: "Shadow / Velvet Card",
        spec: "X: 0  Y: 18  Blur: 48  Spread: −16  #000000 @ 70%",
        use: "Product cards, content tiles, image panels",
        preview: (
            <div style={{
                width: "160px",
                height: "100px",
                backgroundColor: "#220817",
                border: "1px solid #3A0712",
                borderRadius: "2px",
                boxShadow: effects.velvetCard,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", color: "#A79D9A", letterSpacing: "0.05em" }}>Product card</span>
            </div>
        ),
    },
    {
        id: "soft-glow",
        name: "Shadow / Soft Glow",
        spec: "X: 0  Y: 0  Blur: 80  Spread: 0  #65111F @ 35%",
        use: "Email signup panels, editorial callout sections, CTA blocks",
        preview: (
            <div style={{
                width: "160px",
                height: "100px",
                backgroundColor: "#3A0712",
                borderRadius: "2px",
                boxShadow: effects.softGlow,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", color: "#E8D6C0", letterSpacing: "0.05em" }}>Email panel</span>
            </div>
        ),
    },
    {
        id: "glass-veil",
        name: "Blur / Glass Veil",
        spec: "Background blur: 20  Fill: #050505 @ 55%",
        use: "Nav overlays, sticky headers, hero text blocks over imagery",
        preview: (
            <div style={{ position: "relative", width: "160px", height: "100px", borderRadius: "2px", overflow: "hidden" }}>
                {/* Simulated background */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #3A0712, #65111F, #220817)" }} />
                <div style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: effects.glassVeilBg,
                    backdropFilter: effects.glassVeilBlur,
                    WebkitBackdropFilter: effects.glassVeilBlur,
                    borderBottom: "1px solid rgba(232,214,192,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#E8D6C0", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>Nav / overlay</span>
                </div>
            </div>
        ),
    },
];


const BrandEffects = () => {
    return (
        <section>
            <p style={{ fontFamily: 'DM Sans', fontSize: '11px', letterSpacing: '0.2em', color: "#A79D9A", textTransform: "uppercase", marginBottom: "24px" }}>Effects</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "36px", color: "#E8D6C0", marginBottom: "16px", lineHeight: 1.1 }}>
                Depth & Atmosphere
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#A79D9A", marginBottom: "48px", lineHeight: 1.7, maxWidth: "480px" }}>
                Three effects. Used with restraint. Shadow creates weight. Glow creates warmth. Glass creates dimension without opacity.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                {effectDefs.map((ef) => (
                    <div
                        key={ef.id}
                        style={{
                            backgroundColor: "#0D0005",
                            border: "1px solid #3A0712",
                            display: "grid",
                            gridTemplateColumns: "220px 1fr 260px",
                            overflow: "hidden",
                        }}
                    >
                        {/* Label */}
                        <div style={{ borderRight: "1px solid #3A0712", padding: "32px 28px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px" }}>
                            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#E8D6C0", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500 }}>
                                {ef.name}
                            </div>
                            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#65111F", letterSpacing: "0.05em", lineHeight: 1.6 }}>
                                {ef.spec}
                            </div>
                        </div>

                        {/* Use */}
                        <div style={{ borderRight: "1px solid #3A0712", padding: "32px 32px", display: "flex", alignItems: "center" }}>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#A79D9A", lineHeight: 1.6, margin: 0, fontWeight: 300 }}>
                                {ef.use}
                            </p>
                        </div>

                        {/* Preview */}
                        <div style={{ padding: "32px 40px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#050505" }}>
                            {ef.preview}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default BrandEffects;