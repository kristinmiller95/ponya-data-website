const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer style={footerStyle}>
			<div style={contentStyle}>
				<div style={brandBlock}>
					{/* Sans font, Uppercase, with Trademark */}
					<h3 style={logoStyle}>
						PONYA DATA<span style={tmStyle}>™</span>
					</h3>
					{/* Main font for slogan */}
					<p style={taglineStyle}>
						Transforming scattered data into clear insights.
					</p>
				</div>

				<div style={metaStyle}>
					<span style={monoStyle}>EST. 2026</span>
					<span style={monoStyle}>© {currentYear} ALL RIGHTS RESERVED</span>
				</div>
			</div>
		</footer>
	);
};

// --- STYLES ---

const footerStyle = {
	backgroundColor: "var(--primary)",
	color: "var(--white)",
	padding: "80px 5% 40px 5%",
	marginTop: "auto",
};

const contentStyle = {
	maxWidth: "1200px",
	margin: "0 auto",
	display: "flex",
	justifyContent: "space-between",
	alignItems: "flex-end",
	flexWrap: "wrap",
	gap: "2.5rem",
};

const logoStyle = {
	fontFamily: "var(--font-sans)",
	fontSize: "2rem",
	fontWeight: "500",
	margin: 0,
	display: "flex",
	alignItems: "flex-start",
};

const tmStyle = {
	fontSize: "1rem",
	verticalAlign: "top",
	marginLeft: "1px",
};

const taglineStyle = {
	fontFamily: "var(--font-main)",
	fontSize: "0.9rem",
	marginTop: "1rem",
	fontWeight: "300",
	opacity: 0.9,
};

const metaStyle = {
	display: "flex",
	flexDirection: "column",
	alignItems: "flex-end",
	gap: "0.5rem",
};

const monoStyle = {
	fontFamily: "var(--font-mono)",
	fontSize: "0.7rem",
	letterSpacing: "0.15em",
	opacity: 0.7,
};

const brandBlock = {
	textAlign: "left",
};

export default Footer;
