const skills = {
	frontend: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Material UI'],
	backend: ['Django', 'Python', 'Node.js', 'Express'],
	tools: ['Git & GitHub', 'VS Code', 'PostgreSQL', 'Vite', 'npm'],
};

const Skills = () => {
	return (
		<section id='skills' className='section section--alt'>
			<div className='section__inner'>
				<h2 className='section__title'>Skills</h2>
				<div className='skills__grid'>
					<div>
						<h3>Frontend</h3>
						<ul>
							{skills.frontend.map((s) => (
								<li key={s}>{s}</li>
							))}
						</ul>
					</div>
					<div>
						<h3>Backend</h3>
						<ul>
							{skills.backend.map((s) => (
								<li key={s}>{s}</li>
							))}
						</ul>
					</div>
					<div>
						<h3>Tools</h3>
						<ul>
							{skills.tools.map((s) => (
								<li key={s}>{s}</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Skills;
