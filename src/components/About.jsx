import React from "react";

const About = () => {
	return (
		<section id="about" style={aboutSectionStyle}>
			<div style={containerStyle}>
				<div style={contentStyle}>
					<p style={eyebrowStyle}>OUR MISSION</p>

					<h2 style={headlineStyle}>
						We believe that clinical expertise shouldn't be buried in fragmented
						data.
					</h2>

					<p style={bodyTextStyle}>
						Ponya Data was built to bridge the gap between exhaustive patient
						records and immediate diagnostic clarity. By synthesizing complex
						histories into intelligent narratives, we allow clinicians to return
						their focus to the art of care, backed by the precision of data.
					</p>
				</div>
			</div>
		</section>
	);
};

// --- STYLES ---

const aboutSectionStyle = {
	backgroundColor: "var(--white)",
	padding: "80px 5%",
	display: "flex",
	justifyContent: "center",
};

const containerStyle = {
	maxWidth: "900px",
	width: "100%",
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
	textAlign: "center",
};

const contentStyle = {
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
};

const eyebrowStyle = {
	fontFamily: "var(--font-mono)",
	color: "var(--primary)",
	fontSize: "0.75rem",
	letterSpacing: "0.15em",
	marginBottom: "1.5rem",
};

const headlineStyle = {
	fontFamily: "var(--font-main)",
	fontSize: "clamp(2rem, 3.5vw, 2.8rem)", // Slightly more compact
	color: "var(--deep-black)",
	lineHeight: "1.3",
	fontWeight: "400",
	maxWidth: "800px",
	margin: "0 auto",
};

const bodyTextStyle = {
	fontFamily: "var(--font-sans)",
	fontSize: "1.15rem",
	fontWeight: "300",
	color: "var(--text-gray)",
	lineHeight: "1.6",
	marginTop: "2rem",
	maxWidth: "700px",
};

export default About;
