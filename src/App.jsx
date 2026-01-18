import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import USPs from "./components/USPs";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

function App() {
	return (
		<div className="App">
			<Navbar />
			<main>
				<Hero />
				<About />
				<USPs />
				<RegistrationForm />
			</main>
			<Footer />
		</div>
	);
}

export default App;
