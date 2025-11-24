const Contact = () => {
	return (
		<section id='contact' className='section'>
			<div className='section__inner'>
				<h2 className='section__title'>Contact</h2>
				<p className='section__text'>Want to collaborate or just say hi? You can reach me here:</p>
				<div className='contact__methods'>
					<a href='mailto:your-email@example.com' className='btn btn--primary'>
						Email me
					</a>
					<a
						href='https://github.com/YOUR_GITHUB'
						target='_blank'
						rel='noreferrer'
						className='btn btn--ghost'
					>
						GitHub
					</a>
					<a
						href='https://www.linkedin.com/https://www.linkedin.com/'
						target='_blank'
						rel='noreferrer'
						className='btn btn--ghost'
					>
						LinkedIn
					</a>
				</div>
			</div>
		</section>
	);
};

export default Contact;
