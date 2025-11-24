const projects = [
	{
		name: 'JMKart',
		tech: 'Django · PostgreSQL · Bootstrap',
		description: 'An e-commerce platform with product catalog, cart, and checkout.',
		link: '#', // later: GitHub or live link
	},
	{
		name: 'House Party',
		tech: 'Django · React · Spotify API',
		description:
			'A room-based music controller where guests can vote on songs and control playback.',
		link: '#',
	},
	{
		name: 'BrightMind',
		tech: 'React · Node · MongoDB',
		description: 'A learning platform with courses, lessons, and to-do management for students.',
		link: '#',
	},
];

const Projects = () => {
	return (
		<section id='projects' className='section'>
			<div className='section__inner'>
				<h2 className='section__title'>Projects</h2>
				<p className='section__subtitle'>A few things I&apos;ve been working on recently.</p>
				<div className='cards'>
					{projects.map((project) => (
						<article key={project.name} className='card'>
							<h3 className='card__title'>{project.name}</h3>
							<p className='card__tech'>{project.tech}</p>
							<p className='card__body'>{project.description}</p>
							<a href={project.link} className='card__link'>
								View project →
							</a>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};

export default Projects;

// const projects = [
// 	{ name: 'JMKart', description: 'E-commerse with Django.', link: '#' },
// 	{ name: 'House Party', description: 'Spotify-powered room controller.', link: '#' },
// 	{ name: 'BrightMind', description: 'Learning platform with React', link: '#' },
// ];

// const Projects = () => {
// 	return (
// 		<section id='projects'>
// 			<h2>Project</h2>
// 			<div>
// 				{projects.map((project) => (
// 					<article key={project.name}>
// 						<h3>{project.name}</h3>
// 						<p>{project.description}</p>
// 						<a href='{project.link}'>View details</a>
// 					</article>
// 				))}
// 			</div>
// 		</section>
// 	);
// };

// export default Projects;
