const Hero = () => {
	return (
		<section id='hero' className='section hero'>
			<div className='hero__content'>
				<p className='hero__tag'>Full-Stack Developer</p>
				<h1 className='hero__title'>Hi, I&apos;m Joemer.</h1>
				<p className='hero__subtitle'>
					I build modern web apps with Django, React, and friendly UI design.
				</p>
				<div className='hero__buttons'>
					<a href='#projects' className='btn btn--primary'>
						View projects
					</a>
					<a href='#contact' className='btn btn--ghost'>
						Contact me
					</a>
				</div>
			</div>
			<div className='hero__side'>
				<div className='hero__card'>
					<p>Currently working on</p>
					<h3>JMKart · House Party · BrightMind</h3>
				</div>
			</div>
		</section>
	);
};

export default Hero;

// const Hero = () => {
// 	return (
// 		<section id='hero'>
// 			<h1>Hi, I'm Joemer.</h1>
// 			<p>I build full-stack with Django, React, and more</p>
// 			<a href='#projects'>View my work</a>
// 		</section>
// 	);
// };

// export default Hero;
