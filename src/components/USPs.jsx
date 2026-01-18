import React, { useState } from "react";
import { Zap, Target, Brain, ShieldCheck } from "lucide-react";

const USPs = () => {
	const [currentIndex, setCurrentIndex] = useState(0);

	const slides = [
		{
			icon: <Zap size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Title One",
			text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
		},
		{
			icon: <Target size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Title Two",
			text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
		},
		{
			icon: <Brain size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Title Three",
			text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
		},
		{
			icon: <ShieldCheck size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Title Four",
			text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
		},
	];

	const nextSlide = () => {
		setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
	};

	const prevSlide = () => {
		setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
	};

	return (
		<section style={pageWrapper}>
			{/* 1. HIGH-CONTRAST LINEAR GRADIENT */}
			<div style={linearBackgroundStyle}></div>

			{/* 2. YOUR SUBTLE WIRE SVG */}
			<div style={wireContainerStyle}>
				<svg
					width="100%"
					height="100%"
					viewBox="0 0 800 800"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M-50 500Q200 100 400 400T850 300"
						stroke="var(--primary)"
						strokeWidth="0.5"
						strokeOpacity="0.1"
					/>
					<path
						d="M-20 200Q300 600 500 200T900 600"
						stroke="var(--primary)"
						strokeWidth="0.5"
						strokeOpacity="0.1"
					/>
					<path
						d="M400 0C600 200 200 600 400 800"
						stroke="var(--primary)"
						strokeWidth="0.5"
						strokeOpacity="0.1"
					/>
					<circle
						cx="400"
						cy="400"
						r="320"
						stroke="var(--primary)"
						strokeWidth="0.5"
						strokeOpacity="0.1"
						strokeDasharray="2 10"
					/>
				</svg>
			</div>

			<div style={innerContainer}>
				<div style={leftColumn}>
					<p style={monoLabel}>THE PONYA ADVANTAGE</p>
					<h2 style={titleStyle}>
						Lorem ipsum dolor <br />
						sit eiusmod.
					</h2>
				</div>

				<div style={rightColumn}>
					<div style={glassCardStyle}>
						<div style={iconWrapper}>{slides[currentIndex].icon}</div>
						<h3 style={cardTitle}>{slides[currentIndex].title}</h3>
						<p style={cardText}>{slides[currentIndex].text}</p>

						<div style={navWrapper}>
							<button onClick={prevSlide} style={navButtonStyle}>
								←
							</button>
							<span style={counterStyle}>
								{currentIndex + 1} / {slides.length}
							</span>
							<button onClick={nextSlide} style={navButtonStyle}>
								→
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

// --- STYLES ---

const pageWrapper = {
	padding: "100px 5%",
	backgroundColor: "#FFFFFF",
	display: "flex",
	justifyContent: "center",
	position: "relative",
	overflow: "hidden",
};

const linearBackgroundStyle = {
	position: "absolute",
	inset: 0,
	background:
		"linear-gradient(315deg, rgba(184, 227, 233, 0.3) 8%, rgba(255, 255, 255, 0.5) 30%), rgba(249, 244, 241, 10) 9%",
	zIndex: 0,
};

const wireContainerStyle = {
	position: "absolute",
	width: "120%",
	height: "120%",
	top: "-10%",
	left: "-10%",
	zIndex: 1,
	opacity: 1,
	pointerEvents: "none",
};

const innerContainer = {
	maxWidth: "1200px",
	width: "100%",
	display: "flex",
	gap: "4rem",
	alignItems: "center",
	flexWrap: "wrap",
	zIndex: 2,
};

const glassCardStyle = {
	backgroundColor: "rgba(255, 255, 255, 0.35)",
	backdropFilter: "blur(40px) saturate(160%)",
	WebkitBackdropFilter: "blur(40px) saturate(160%)",
	border: "1px solid rgba(255, 255, 255, 0.7)",
	boxShadow: "0 40px 100px -20px rgba(2, 71, 254, 0.1)",
	padding: "3.5rem",
	borderRadius: "40px",
	width: "100%",
	minHeight: "460px",
	display: "flex",
	flexDirection: "column",
};

// ... (Typography and Column styles)
const leftColumn = { flex: "1.1", minWidth: "320px" };
const rightColumn = {
	flex: "0.9",
	minWidth: "340px",
	display: "flex",
	justifyContent: "center",
	position: "relative",
};
const monoLabel = {
	fontFamily: "var(--font-mono)",
	fontSize: "0.75rem",
	color: "var(--primary)",
	letterSpacing: "0.2em",
	marginBottom: "1.5rem",
};
const titleStyle = {
	fontFamily: "var(--font-main)",
	fontWeight: "500",
	fontSize: "clamp(2.5rem, 5vw, 3.2rem)",
	color: "var(--deep-black)",
	lineHeight: "1.1",
	margin: 0,
};
const iconWrapper = { marginBottom: "2.2rem" };
const cardTitle = {
	fontFamily: "var(--font-mono)",
	color: "var(--deep-black)",
	textTransform: "uppercase",
	fontSize: "1.2rem",
	marginBottom: "1rem",
	fontWeight: "600",
};
const cardText = {
	fontFamily: "var(--font-sans)",
	fontWeight: "300",
	color: "#222",
	lineHeight: "1.6",
	fontSize: "1.1rem",
};
const navWrapper = {
	marginTop: "auto",
	paddingTop: "2.5rem",
	display: "flex",
	alignItems: "center",
	gap: "1.5rem",
};
const navButtonStyle = {
	backgroundColor: "var(--white)",
	border: "1px solid rgba(0,0,0,0.05)",
	borderRadius: "50%",
	width: "56px",
	height: "56px",
	cursor: "pointer",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
};
const counterStyle = {
	fontFamily: "var(--font-mono)",
	fontSize: "0.85rem",
	color: "#666",
	letterSpacing: "0.1em",
};

export default USPs;
