import React, { useState, useEffect } from "react";
// Import the logo path as usual
import logo from "../assets/logo.svg";

const Navbar = () => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 50);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToSection = (e, id) => {
		e.preventDefault();
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	const dynamicNavStyle = {
		...navContainerBase,
		backgroundColor: scrolled
			? "rgba(255, 255, 255, 0.7)"
			: "var(--white, #ffffff)",
		backdropFilter: scrolled ? "blur(15px)" : "none",
		WebkitBackdropFilter: scrolled ? "blur(15px)" : "none",
		borderBottom: scrolled
			? "1px solid rgba(0, 0, 0, 0.05)"
			: "1px solid #eaeaea",
		padding: scrolled ? "0.8rem 5%" : "1.2rem 5%",
	};

	return (
		<nav style={dynamicNavStyle}>
			<div style={logoContainer}>
				{/* Using a mask allows us to use the SVG file as a shape 
                  and fill it with the CSS variable color.
                */}
				<div role="img" aria-label="PonyaData Logo" style={logoImageStyle} />
			</div>

			<div style={linksStyle}>
				<a
					href="#about"
					onClick={(e) => scrollToSection(e, "about")}
					style={linkItemStyle}
				>
					About
				</a>
				<a
					href="#register"
					onClick={(e) => scrollToSection(e, "register")}
					style={linkItemStyle}
				>
					Contact Us
				</a>
			</div>
		</nav>
	);
};

// --- STYLES ---

const navContainerBase = {
	display: "flex",
	justifyContent: "space-between",
	alignItems: "center",
	position: "sticky",
	top: 0,
	width: "100%",
	boxSizing: "border-box",
	zIndex: 1000,
	transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
};

const logoContainer = {
	display: "flex",
	alignItems: "center",
};

const logoImageStyle = {
	height: "32px",
	width: "150px", // Adjust this width based on your logo's actual proportions
	backgroundColor: "var(--primary, #222669)",
	// The mask uses the SVG as a cutout
	WebkitMask: `url(${logo}) no-repeat center`,
	mask: `url(${logo}) no-repeat center`,
	WebkitMaskSize: "contain",
	maskSize: "contain",
	display: "block",
};

const linksStyle = {
	display: "flex",
	gap: "3rem",
};

const linkItemStyle = {
	textDecoration: "none",
	color: "var(--deep-black, #000000)",
	fontFamily: "var(--font-main, sans-serif)",
	fontSize: "1rem",
	fontWeight: "400",
	letterSpacing: "-0.01em",
	transition: "opacity 0.2s ease",
};

export default Navbar;
