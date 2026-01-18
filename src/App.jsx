import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
	return (
		<div className="App">
			{/* 1. The Navigation Bar */}
			<Navbar />

			{/* 2. The Hero Section */}
			<main>
				<Hero />
			</main>

			{/* 3. Future Sections (About, Form, Footer) will go here */}
			<section id="about" style={{ padding: "80px 5%", textAlign: "center" }}>
				{/* We will build this next! */}
			</section>
		</div>
	);
}

export default App;
