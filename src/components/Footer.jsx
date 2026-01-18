const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer style={footerStyle}>
			<div style={contentStyle}>
				<div style={brandBlock}>
					<h3 style={logoStyle}>PonyaData</h3>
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

const footerStyle = {
	backgroundColor: "var(--deep-black)",
	color: "var(--off-white)",
	padding: "60px 5% 40px 5%",
	marginTop: "auto",
};

const contentStyle = {
	maxWidth: "1200px",
	margin: "0 auto",
	display: "flex",
	justifyContent: "space-between",
	alignItems: "flex-end",
	flexWrap: "wrap",
	gap: "2rem",
};

const logoStyle = {
	fontFamily: "var(--font-main)",
	fontSize: "1.5rem",
	marginBottom: "0.5rem",
};

const taglineStyle = {
	fontFamily: "var(--font-serif)",
	fontSize: "0.9rem",
	opacity: 0.7,
};

const metaStyle = {
	display: "flex",
	flexDirection: "column",
	alignItems: "flex-end",
	gap: "0.5rem",
};

const monoStyle = {
	fontFamily: "var(--font-mono)",
	fontSize: "0.75rem",
	letterSpacing: "0.1em",
	opacity: 0.5,
};

const brandBlock = {
	textAlign: "left",
};

export default Footer;
