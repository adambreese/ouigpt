const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const shouldRun = !reducedMotion;
const form = document.querySelector('form');
const planch = document.querySelector('#logomark');
const board = document.querySelector('#ouija');
let animating = false;

let mouseX = 0;
let mouseY = 0;

function handleForm(event) { 
	event.preventDefault(); 
	let rect = board.getBoundingClientRect();
	let response = [];
	
	response.push([rect.right*0.70, rect.top * 1.2]);	
	response.push([rect.left * 1.8, rect.top * 0.9]);
	response.push([rect.left * 2.3, rect.top * 1.1]);

	let planchBox = planch.getBoundingClientRect();
	let planchX= planchBox.x;
	let planchY = planchBox.y;
	planch.animate([
		// {transform: `translateX(${planchX}px) translateY(${planchY}px)`},
		{transform: `translateX(${response[0][0]}px) translateY(${response[0][1]}px) rotate(-30deg)`},
		{transform: `translateX(${response[1][0]}px) translateY(${response[1][1]}px) rotate(10deg)`},
		{transform: `translateX(${response[2][0]}px) translateY(${response[2][1]}px) rotate(-15deg)`},
		{transform: `translateX(${planchX}px) translateY(${planchY}px)`}, 
	], 10000);	
	animating = false;	
}
form.addEventListener('submit', handleForm);
planch.addEventListener('animationend', () => {
	animating = true;
});

if (shouldRun) {

	const wordmark = document.querySelector('#wordmark');	
	let bottomBound = wordmark.getBoundingClientRect().bottom;
	wordmark.addEventListener("mousemove", (e) => {
		mouseX = e.clientX;		
		mouseY = e.clientY;
	});

	function animate() {
		if (!animating) {
			planch.style.setProperty('--mouseX', `${Math.round(mouseX)}px`);
			if (mouseY*1.5 >= bottomBound) {
				mouseY = bottomBound-(bottomBound*0.30);		
			}
			planch.style.setProperty('--mouseY', `${Math.round(mouseY)}px`);	
			requestAnimationFrame(animate);
		}
	}
	requestAnimationFrame(animate);
}
