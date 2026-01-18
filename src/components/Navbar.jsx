import logo from "../assets/logo.svg";

const Navbar = () => {
	const handleScroll = (e, id) => {
		e.preventDefault();
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<nav style={navContainerStyle}>
			<div style={logoStyle}>
				<img src={logo} alt="PonyaData Logo" style={{ height: "32px" }} />
			</div>

			<div style={linksStyle}>
				<a
					href="#about"
					onClick={(e) => handleScroll(e, "about")}
					style={linkItemStyle}
				>
					About
				</a>
				<a
					href="#contact"
					onClick={(e) => handleScroll(e, "contact")}
					style={linkItemStyle}
				>
					Contact Us
				</a>
			</div>
		</nav>
	);
};

const navContainerStyle = {
	display: "flex",
	justifyContent: "space-between",
	alignItems: "center",
	padding: "1rem 5%",
	backgroundColor: "var(--white)", // White background
	borderBottom: "1px solid #eaeaea", // Optional: adds a very faint line to define the edge
	position: "sticky",
	top: 0,
	width: "100%",
	boxSizing: "border-box",
	zIndex: 1000,
};

const logoStyle = {
	display: "flex",
	alignItems: "center",
};

const linksStyle = {
	display: "flex",
	gap: "3rem",
};

const linkItemStyle = {
	textDecoration: "none",
	color: "var(--deep-black)", // Black (020917)
	fontFamily: "var(--font-main)", // Stack Sans Headline
	fontSize: "1rem",
	fontWeight: "400", // "Regular" weight
	letterSpacing: "-0.01em",
	transition: "color 0.2s",
};

export default Navbar;
