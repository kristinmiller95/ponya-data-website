import React, { useState, useEffect } from "react";
import logo from "../assets/logo.svg";

const Navbar = () => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			// Becomes "glassy" after 50px of scrolling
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

	// --- DYNAMIC STYLES ---
	const dynamicNavStyle = {
		...navContainerBase,
		/* Starts Solid White, transitions to Glass */
		backgroundColor: scrolled ? "rgba(255, 255, 255, 0.7)" : "var(--white)",
		backdropFilter: scrolled ? "blur(15px)" : "none",
		WebkitBackdropFilter: scrolled ? "blur(15px)" : "none",
		borderBottom: scrolled
			? "1px solid rgba(0, 0, 0, 0.05)"
			: "1px solid #eaeaea",
		padding: scrolled ? "0.8rem 5%" : "1.2rem 5%", // Subtle height shrink on scroll
	};

	return (
		<nav style={dynamicNavStyle}>
			<div style={logoContainer}>
				<img src={logo} alt="PonyaData Logo" style={logoImageStyle} />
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
	transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)", // Smooth transition
};

const logoContainer = {
	display: "flex",
	alignItems: "center",
};

const logoImageStyle = {
	height: "32px",
	display: "block",
};

const linksStyle = {
	display: "flex",
	gap: "3rem",
};

const linkItemStyle = {
	textDecoration: "none",
	color: "var(--deep-black)",
	fontFamily: "var(--font-main)",
	fontSize: "1rem",
	fontWeight: "400",
	letterSpacing: "-0.01em",
	transition: "opacity 0.2s ease",
};

export default Navbar;
