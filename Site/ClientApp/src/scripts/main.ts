import '@/styles/main.scss';

const runtimeState = document.querySelector<HTMLElement>('[data-runtime-state]');
const localTime = document.querySelector<HTMLElement>('[data-local-time]');
const revealTargets = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (runtimeState) {
	runtimeState.textContent = import.meta.env.DEV
		? 'Vite dev server подключен'
		: 'Production assets из wwwroot/build';
}

if (localTime) {
	const formatter = new Intl.DateTimeFormat(undefined, {
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit'
	});

	const updateTime = () => {
		localTime.textContent = formatter.format(new Date());
	};

	updateTime();
	window.setInterval(updateTime, 1000);
}

if ('IntersectionObserver' in window && revealTargets.length > 0) {
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{
			threshold: 0.18
		}
	);

	revealTargets.forEach((target) => observer.observe(target));
}
