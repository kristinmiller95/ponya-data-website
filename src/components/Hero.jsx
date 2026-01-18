import React from "react";

const Hero = () => {
	return (
		<section style={heroSectionStyle}>
			{/* Background Mesh Elements */}
			<div style={meshGradientStyle}></div>
			<div style={blobStyle}></div>

			<div style={heroGridStyle}>
				{/* Left Column: Text & CTA */}
				<div style={textContainerStyle}>
					<p style={eyebrowStyle}>LOREM IPSUM DOLOR SIT AMET</p>

					<h1 style={headlineStyle}>
						Lorem ipsum dolor. <br />
						it amet adipiscing.
					</h1>

					<p style={bodyTextStyle}>
						Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
						faucibus ex sapien vitae pellentesque.
					</p>

					<div style={ctaContainer}>
						<a href="#register" style={{ textDecoration: "none" }}>
							<button style={ctaButtonStyle}>Register your interest</button>
						</a>
					</div>
				</div>

				{/* Right Column: Empty spacer to maintain layout balance */}
				<div style={visualContainerStyle}>
					{/* Future visual elements can be added here */}
				</div>
			</div>
		</section>
	);
};

// --- STYLES ---

const heroSectionStyle = {
	width: "100%",
	minHeight: "90vh",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	backgroundColor: "var(--white)",
	padding: "0 8%",
	position: "relative",
	overflow: "hidden",
};

const meshGradientStyle = {
	position: "absolute",
	top: 0,
	left: 0,
	right: 0,
	bottom: 0,
	background: `radial-gradient(at 0% 100%, var(--primary) 0%, transparent 60%),
        radial-gradient(at 100% 0%, var(--primary) 0%, transparent 70%),
        radial-gradient(at 50% 50%, var(--accent-blue) 0%, transparent 80%),
        radial-gradient(at 80% 20%, #e0f2fe 0%, transparent 30%)`,
	opacity: 0.9, // Kept higher opacity for the primary blue intensity
	zIndex: 1,
};

const blobStyle = {
	position: "absolute",
	width: "1000px",
	height: "800px",
	background: "var(--accent-blue)",
	filter: "blur(120px)",
	top: "10%",
	right: "-10%",
	borderRadius: "50%",
	opacity: 0.4,
	zIndex: 1,
};

const heroGridStyle = {
	maxWidth: "1200px",
	width: "100%",
	display: "grid",
	gridTemplateColumns: "1.2fr 0.8fr",
	gap: "2rem",
	alignItems: "center",
	zIndex: 2,
};

const textContainerStyle = { textAlign: "left" };

const eyebrowStyle = {
	fontFamily: "var(--font-mono)",
	color: "var(--deep-black)",
	fontSize: "0.8rem",
	letterSpacing: "0.2em",
	marginBottom: "1.5rem",
};

const headlineStyle = {
	fontFamily: "var(--font-main)",
	fontSize: "clamp(3rem, 6vw, 4.8rem)",
	color: "var(--deep-black)",
	lineHeight: "1.1",
	fontWeight: "500",
	margin: "0",
	letterSpacing: "-0.02em",
};

const bodyTextStyle = {
	fontFamily: "var(--font-sans)",
	fontSize: "1.2rem",
	fontWeight: "300",
	color: "var(--deep-black)",
	lineHeight: "1.5",
	marginTop: "2rem",
	maxWidth: "550px",
};

const ctaContainer = { marginTop: "3.5rem" };

const ctaButtonStyle = {
	backgroundColor: "var(--deep-black)",
	color: "var(--white)",
	border: "none",
	padding: "1.1rem 2.5rem",
	fontFamily: "var(--font-sans)",
	fontSize: "1rem",
	fontWeight: "500",
	borderRadius: "12px",
	cursor: "pointer",
	boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
};

const visualContainerStyle = {
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
	minHeight: "400px",
};

export default Hero;
