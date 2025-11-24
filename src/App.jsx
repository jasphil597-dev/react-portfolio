import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css'; // we'll create this

function App() {
	return (
		<div className='app'>
			<Navbar />
			<main>
				<Hero />
				<About />
				<Projects />
				<Skills />
				<Contact />
			</main>
			<Footer />
		</div>
	);
}

export default App;

// import Navbar from './components/Navbar';
// import Hero from './components/Hero';
// import Projects from './components/Projects';
// import Contact from './components/Contact';

// function App() {
// 	return (
// 		<>
// 			<Navbar />
// 			<Hero />
// 			<Projects />
// 			<Contact />

// 			{/* Later: <About /> <Footer />}

// 			{/* <div>
// 				<h1>Joemer Samchez</h1>
// 				<p>Full-Stack Developer</p>
// 			</div> */}
// 		</>
// 	);
// }

// export default App;
