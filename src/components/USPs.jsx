import { useState } from "react";
import {
	Zap,
	Target,
	Brain,
	ShieldCheck,
	ArrowLeft,
	ArrowRight,
} from "lucide-react";

const USPs = () => {
	const [currentIndex, setCurrentIndex] = useState(0);

	const slides = [
		{
			icon: <Zap size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Instant Synthesis",
			text: "Convert decades of fragmented patient history into a cohesive narrative in seconds. Stop digging, start deciding.",
		},
		{
			icon: <Target size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Intelligent Precision",
			text: "Our AI identifies critical trends and outliers that manual reviews might miss, ensuring no diagnostic detail is overlooked.",
		},
		{
			icon: <Brain size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Cognitive Freedom",
			text: "By automating the data heavy-lifting, we restore your mental energy for what matters most: the patient in front of you.",
		},
		{
			icon: <ShieldCheck size={32} strokeWidth={1.5} color="var(--primary)" />,
			title: "Enterprise Security",
			text: "Built with HIPAA and GDPR compliance at the core. Your patient data is encrypted, anonymized, and never used to train public models.",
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
			<div style={innerContainer}>
				{/* Left Column: Headline */}
				<div style={leftColumn}>
					<p style={monoLabel}>THE PONYA ADVANTAGE</p>
					<h2 style={titleStyle}>Lorem ipsum dolor sit amet.</h2>
				</div>

				{/* Right Column: Glass Carousel */}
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
	backgroundColor: "var(--white)", // Main page background
	display: "flex",
	justifyContent: "center",
};

const innerContainer = {
	maxWidth: "1200px",
	width: "100%",
	backgroundColor: "var(--off-white)",
	padding: "80px 5%",
	borderRadius: "30px",
	display: "flex",
	gap: "4rem",
	alignItems: "center",
	flexWrap: "wrap",
};

const leftColumn = {
	flex: "1",
	minWidth: "300px",
};

const rightColumn = {
	flex: "1",
	minWidth: "320px",
	display: "flex",
	justifyContent: "center",
};
const glassCardStyle = {
	position: "relative",
	backgroundColor: "rgba(255, 255, 255, 0.4)",
	backdropFilter: "blur(20px) saturate(160%)",
	WebkitBackdropFilter: "blur(20px) saturate(160%)",

	/* Double Border Effect: Thin white inner, soft dark outer */
	border: "1px solid rgba(255, 255, 255, 0.7)",
	outline: "1px solid rgba(0, 0, 0, 0.01)",

	boxShadow: `
        0 8px 32px 0 rgba(31, 38, 135, 0.07),
        inset 0 0 0 1px rgba(255, 255, 255, 0.2)
    `,

	padding: "3.5rem",
	borderRadius: "32px",
	width: "100%",
	minHeight: "420px",
	display: "flex",
	flexDirection: "column",
	overflow: "hidden",
};

const navWrapper = {
	marginTop: "auto",
	paddingTop: "2rem",
	display: "flex",
	alignItems: "center",
	gap: "1.5rem",
};

const navButtonStyle = {
	backgroundColor: "white",
	border: "none",
	borderRadius: "50%",
	width: "48px",
	height: "48px",
	cursor: "pointer",
	fontSize: "1.2rem",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	transition: "all 0.2s ease",
};

const counterStyle = {
	fontFamily: "var(--font-mono)",
	fontSize: "0.85rem",
	color: "var(--text-gray)",
	letterSpacing: "0.1em",
};

const monoLabel = {
	fontFamily: "var(--font-mono)",
	fontSize: "0.85rem",
	color: "var(--text-gray)",
	letterSpacing: "0.2em",
	marginBottom: "1.5rem",
};

const titleStyle = {
	fontFamily: "var(--font-main)",
	fontWeight: "500",
	fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
	color: "var(--deep-black)",
	lineHeight: "1.1",
	margin: 0,
};

const iconWrapper = { fontSize: "2.8rem", marginBottom: "1.5rem" };
const cardTitle = {
	fontFamily: "var(--font-mono)",
	color: "var(--deep-black)",
	textTransform: "uppercase",
	fontSize: "1.3rem",
	marginBottom: "0.5rem",
	fontWeight: "400",
};
const cardText = {
	fontFamily: "var(--font-main",
	fontWeight: "300",
	color: "var(--text-gray)",
	lineHeight: "1.4",
	fontSize: "1rem",
};

export default USPs;
