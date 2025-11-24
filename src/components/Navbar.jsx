const Navbar = () => {
	return (
		<header className='navbar'>
			<div className='navbar__logo'>Joemer</div>
			<nav>
				<ul className='navbar__links'>
					<li>
						<a href='#hero'>Home</a>
					</li>
					<li>
						<a href='#about'>About</a>
					</li>
					<li>
						<a href='#projects'>Projects</a>
					</li>
					<li>
						<a href='#skills'>Skills</a>
					</li>
					<li>
						<a href='#contact'>Contact</a>
					</li>
				</ul>
			</nav>
		</header>
	);
};

export default Navbar;

// const Navbar = () => {
// 	return (
// 		<header>
// 			<nav>
// 				<h2>Joemer</h2>
// 				<ul>
// 					<li>
// 						<a href='projects'>Projects</a>
// 					</li>
// 					<li>
// 						<a href='About'>About</a>
// 					</li>
// 					<li>
// 						<a href='contacts'>Contacts</a>
// 					</li>
// 				</ul>
// 			</nav>
// 		</header>
// 	);
// };

// export default Navbar;
