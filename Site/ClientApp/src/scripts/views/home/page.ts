import '@/styles/views/home.scss';

document.addEventListener('DOMContentLoaded', () => {
	const body = document.body;
	body.append(`This page {Home} is rendered by the client-side JavaScript code. It is not prerendered on the server. The content of this page is added to the DOM after the page has loaded. This allows for dynamic content and interactivity that can be updated without a full page reload. You can see this message because JavaScript is enabled in your browser.`);
});
