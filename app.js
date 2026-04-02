const pictures = [
	{
		artist: "Steve Green'hitch",
		date: "October 26 2016",
		title: "Mountain Lake",
		img: "assets/forest.jpg",
	},
	{
		artist: "John Rocks",
		date: "November 02 2026",
		title: "Pacfic Ocean",
		img: "assets/ocean.jpg",
	},
	{
		artist: "Suzy Fallia",
		date: "April 01 1999",
		title: "Oregon Falls",
		img: "assets/waterfall.jpg",
	},
	{
		artist: "Elisabeth Hickio",
		date: "March 12 2012",
		title: "Down The Road",
		img: "assets/hiking.jpg",
	},
	{
		artist: "Miranda Brand",
		date: "June 06 2018",
		title: "Mediteranean Sea",
		img: "assets/sea.jpg",
	},
];

const $btns = document.querySelectorAll(".carousel-btn");

let actualBtn = 0;

for (let i = 0; i < $btns.length; i++) {
	$btns[i].addEventListener("click", () => {
		changeActualButton(i);
		clearInterval(timerInterval);
		interval();
	});
}

function changeActualButton(i) {
	$btns[actualBtn].classList.remove("carousel-btn-active");
	$btns[i].classList.add("carousel-btn-active");

	$btns[actualBtn].innerHTML = "";
	$btns[i].innerHTML = `<div class="carousel-btn-description">
							<h3>${pictures[i].artist}</h3>
							<p>${pictures[i].date}</p>
						</div>
						<h2>${pictures[i].title}</h2>`;
	actualBtn = i;
}

function interval() {
	timerInterval = setInterval(() => {
		if (actualBtn == 4) {
			resetInterval();
		} else {
			changeActualButton(actualBtn + 1);
		}
	}, 2500);
}

document.addEventListener("DOMContentLoaded", () => {
	interval();
});

function resetInterval() {
	let i = 0;
	changeActualButton(i);
	clearInterval(timerInterval)
	interval();
}
