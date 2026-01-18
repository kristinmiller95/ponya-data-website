const Hero = () => {
	return (
		<section style={heroSectionStyle}>
			<div style={heroContentStyle}>
				{/* Eyebrow in Fragment Mono */}
				<p style={eyebrowStyle}>LOREM IPSUM DOLOR SIT AMET</p>

				{/* Headline in Lora (Serif) */}
				<h1 style={headlineStyle}>
					Lorem ipsum dolor.
					<br />
					Sit amet adipiscing.
				</h1>

				{/* Body in Stack Sans */}
				<p style={bodyTextStyle}>
					Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
					faucibus ex sapien vitae pellentesque.
				</p>

				{/* Button - using your primary brand blue */}
				<div style={ctaContainer}>
					<button style={ctaButtonStyle}>Register your interest</button>
				</div>
			</div>
		</section>
	);
};

// --- STYLES ---

const heroSectionStyle = {
	width: "100%",
	minHeight: "85vh",
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
	alignItems: "center",
	/* Gradient Flow: 
     Starts White (to match Nav) 
     -> Accent Blue (B8E3E9) 
     -> Fades into your Primary (222669) at the very bottom 
  */
	background: `linear-gradient(
    45deg, 
    var(--white) 10%, 
    var(--accent-blue) 30%, 
    var(--primary) 85%
  )`,
	padding: "0 5%",
	textAlign: "center",
};

const heroContentStyle = {
	maxWidth: "800px",
};

const eyebrowStyle = {
	fontFamily: "var(--font-mono)",
	color: "var(--deep-black)",
	fontSize: "0.85rem",
	letterSpacing: "0.15em",
	marginBottom: "1.5rem",
	textTransform: "uppercase",
};

const headlineStyle = {
	fontFamily: "var(--font-sans)",
	fontSize: "clamp(3rem, 8vw, 5rem)", // Adjusts based on screen size
	color: "var(--deep-black)",
	lineHeight: "1",
	fontWeight: "500",
	margin: "0",
	letterSpacing: "-0.02em",
};

const bodyTextStyle = {
	fontFamily: "var(--font-main)", // Stack Sans
	fontSize: "1.25rem",
	fontWeight: "300",
	color: "var(--deep-black)",
	lineHeight: "1.4",
	marginTop: "2rem",
	maxWidth: "600px",
	marginLeft: "auto",
	marginRight: "auto",
};

const ctaContainer = {
	marginTop: "3.5rem",
};

const ctaButtonStyle = {
	backgroundColor: "var(--deep-black)",
	color: "var(--white)",
	border: "none",
	padding: "1.2rem 2.5rem",
	fontFamily: "var(--font-main)",
	fontSize: "1.1rem",
	fontWeight: "300",
	borderRadius: "10px",
	cursor: "pointer",
	transition: "transform 0.2s ease",
};

export default Hero;
