import { useState } from "react";

const RegistrationForm = () => {
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		contactNumber: "",
		country: "",
		orgType: "",
		orgSize: "",
	});
	const [consent, setConsent] = useState(false);
	const [status, setStatus] = useState("idle");

	const handleSubmit = async (e) => {
		e.preventDefault();
		setStatus("loading");

		const endpoint = import.meta.env.VITE_LOOPS_ENDPOINT;

		const formBody = [
			`firstName=${encodeURIComponent(formData.firstName)}`,
			`lastName=${encodeURIComponent(formData.lastName)}`,
			`email=${encodeURIComponent(formData.email)}`,
			`contactNumber=${encodeURIComponent(formData.contactNumber)}`,
			`country=${encodeURIComponent(formData.country)}`,
			`orgType=${encodeURIComponent(formData.orgType)}`,
			`orgSize=${encodeURIComponent(formData.orgSize)}`,
			`marketingConsent=${encodeURIComponent(consent)}`,
		].join("&");

		try {
			await fetch(endpoint, {
				method: "POST",
				body: formBody,
				mode: "no-cors",
				headers: {
					"Content-Type": "application/x-www-form-urlencoded",
				},
			});
			setStatus("success");
		} catch (err) {
			console.error("Submission Error:", err);
			setStatus("error");
		}
	};

	if (status === "success") {
		return (
			<section style={sectionWrapper}>
				<div style={solidBoxStyle}>
					<h2
						style={{ fontFamily: "var(--font-main)", color: "var(--primary)" }}
					>
						Thank you
					</h2>
					<p style={{ fontFamily: "var(--font-sans)", marginTop: "1rem" }}>
						Your registration has been received. We will be in touch soon.
					</p>
				</div>
			</section>
		);
	}

	return (
		<section id="register" style={sectionWrapper}>
			<div style={contentAligner}>
				{/* 1. HEADINGS MOVED OUTSIDE THE BOX */}
				<div style={textHeaderStyle}>
					<h2 style={headingStyle}>Contact our team</h2>
					<p style={subheadingStyle}>
						Please leave your details and we'll be in contact shortly.
					</p>
				</div>

				{/* 2. SOLID WHITE FORM CONTAINER */}
				<div style={solidBoxStyle}>
					<form onSubmit={handleSubmit} style={formStyle}>
						<div style={gridRow}>
							<input
								type="text"
								placeholder="First Name *"
								required
								style={inputStyle}
								value={formData.firstName}
								onChange={(e) =>
									setFormData({ ...formData, firstName: e.target.value })
								}
							/>
							<input
								type="text"
								placeholder="Last Name *"
								required
								style={inputStyle}
								value={formData.lastName}
								onChange={(e) =>
									setFormData({ ...formData, lastName: e.target.value })
								}
							/>
						</div>

						<input
							type="email"
							placeholder="Email Address *"
							required
							style={inputStyle}
							value={formData.email}
							onChange={(e) =>
								setFormData({ ...formData, email: e.target.value })
							}
						/>

						<input
							type="tel"
							placeholder="Contact Number (incl. Country Code) *"
							required
							style={inputStyle}
							value={formData.contactNumber}
							onChange={(e) =>
								setFormData({ ...formData, contactNumber: e.target.value })
							}
						/>

						<input
							type="text"
							placeholder="Country *"
							required
							style={inputStyle}
							value={formData.country}
							onChange={(e) =>
								setFormData({ ...formData, country: e.target.value })
							}
						/>

						<div style={gridRow}>
							<select
								required
								style={inputStyle}
								value={formData.orgType}
								onChange={(e) =>
									setFormData({ ...formData, orgType: e.target.value })
								}
							>
								<option value="">Organisation Type *</option>
								<option value="hospital">Hospital</option>
								<option value="clinic">Clinic</option>
								<option value="private-practice">Private Practice</option>
							</select>

							<select
								required
								style={inputStyle}
								value={formData.orgSize}
								onChange={(e) =>
									setFormData({ ...formData, orgSize: e.target.value })
								}
							>
								<option value="">Organisation Size *</option>
								<option value="1-10">1-10 employees</option>
								<option value="11-50">11-50 employees</option>
								<option value="51-200">51-200 employees</option>
								<option value="201+">201+ employees</option>
							</select>
						</div>

						<label style={consentContainer}>
							<input
								type="checkbox"
								required
								checked={consent}
								onChange={(e) => setConsent(e.target.checked)}
								style={checkboxStyle}
							/>
							<span style={consentTextStyle}>
								*By supplying my contact information, I authorise Ponya Data to
								contact me with communications about Ponya Data's products and
								services.
							</span>
						</label>

						<button
							type="submit"
							disabled={status === "loading"}
							style={buttonStyle}
						>
							{status === "loading" ? "Submitting..." : "Submit"}
						</button>

						{status === "error" && (
							<p
								style={{ color: "red", marginTop: "1rem", fontSize: "0.9rem" }}
							>
								Something went wrong. Please check your connection and try
								again.
							</p>
						)}
					</form>
				</div>
			</div>
		</section>
	);
};

// --- STYLES ---
const sectionWrapper = {
	padding: "100px 5%",
	backgroundColor: "var(--white)",
	display: "flex",
	justifyContent: "center",
	minHeight: "100vh",
};

const contentAligner = {
	width: "100%",
	maxWidth: "700px",
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
};

const textHeaderStyle = {
	textAlign: "center",
	marginBottom: "3rem",
};

const solidBoxStyle = {
	width: "100%",
	padding: "3.5rem",
	backgroundColor: "white", // Solid white form box
	borderRadius: "24px",
	boxShadow: "0 20px 50px rgba(0,0,0,0.03)", // Very subtle shadow
	textAlign: "center",
};

const gridRow = {
	display: "grid",
	gridTemplateColumns: "1fr 1fr",
	gap: "1rem",
};

const formStyle = {
	display: "flex",
	flexDirection: "column",
	gap: "1.2rem",
};

const inputStyle = {
	padding: "1rem",
	borderRadius: "10px",
	border: "1px solid rgba(0,0,0,0.08)",
	fontFamily: "var(--font-sans)",
	fontSize: "0.95rem",
	backgroundColor: "var(--white)",
	outline: "none",
};

const headingStyle = {
	fontFamily: "var(--font-main)",
	fontWeight: "500",
	fontSize: "clamp(2rem, 5vw, 2.8rem)",
	color: "var(--deep-black)",
	margin: 0,
};

const subheadingStyle = {
	fontFamily: "var(--font-sans)",
	color: "var(--text-gray)",
	fontSize: "1rem",
	marginTop: "0.8rem",
	fontWeight: "300",
};

const consentContainer = {
	display: "flex",
	gap: "12px",
	textAlign: "left",
	marginTop: "1rem",
	cursor: "pointer",
};

const checkboxStyle = { marginTop: "4px", accentColor: "var(--primary)" };

const consentTextStyle = {
	fontFamily: "var(--font-sans)",
	fontSize: "0.8rem",
	color: "var(--text-gray)",
	lineHeight: "1.5",
};

const buttonStyle = {
	backgroundColor: "var(--primary)",
	color: "var(--white)",
	border: "none",
	padding: "1.2rem 2.5rem",
	fontFamily: "var(--font-main)",
	fontSize: "1.1rem",
	fontWeight: "500",
	borderRadius: "10px",
	cursor: "pointer",
	marginTop: "1rem",
};

export default RegistrationForm;
