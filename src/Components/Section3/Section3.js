import React from "react";
import "./Section3Style.css";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function Section3() {
	const myProjects = [
		{
			img: "ProjectsImages/MemoriesAppImage.png",
			title: "Memories App",
			technoligy1: "ProgrammingLanguagesIcons/ReactIcon.png",
			technoligy2: "ProgrammingLanguagesIcons/NodeJS-Icon-White.png",
			technoligy3: "ProgrammingLanguagesIcons/ExpressLogo.png",
			technoligy4: "ProgrammingLanguagesIcons/MongoDBicon.png ",
			technoligy5: "ProgrammingLanguagesIcons/CSS3Icon.png",
			technoligiesDescription:
				"Built using React Hooks + ContextApi Node+Express, MongoDB, CSS + Material UI ",
			appDescription:
				"A Full-stack App (MERN Stack) which allows you to store each memory into a remote database! , Frontend only on live version!",
			viewSource: "https://github.com/matan2288/Memories-MERN-APP",
			tryItLive: "https://reverent-perlman-db7186.netlify.app/",
		},
		{
			img: "ProjectsImages/WeatherApp.png",
			title: "Weather App",
			technoligy1: "",
			technoligy2: "ProgrammingLanguagesIcons/ReactIcon.png",
			technoligy3: "ProgrammingLanguagesIcons/Sass-Icon.png",
			technoligy4: "ProgrammingLanguagesIcons/CSS3Icon.png",
			technoligy5: '""',
			technoligiesDescription:
				"Built using React Hooks + Axios HTTP Requests , CSS",
			appDescription:
				"A Simple Weather-App which shows you the city weather data you searched for from a live API link.",
			viewSource:
				"https://github.com/matan2288/Weather-App/tree/master/Weather-App-Source",
			tryItLive: "https://matan2288.github.io/Weather-App/",
		},
		{
			img: "ProjectsImages/SudokoImage.png",
			title: "Sudoko Game",
			technoligy1: "",
			technoligy2: "ProgrammingLanguagesIcons/HTML5-Icon.png",
			technoligy3: "ProgrammingLanguagesIcons/CSS3Icon.png",
			technoligy4: "ProgrammingLanguagesIcons/JS-Icon.png",
			technoligy5: "",
			technoligiesDescription: "Built using HTML5, CSS3, Javascript ES6",
			appDescription:
				"A Fully functioning Vanilla JS sudoko game , give it a try! ,  You'll love it!.",
			viewSource: "https://github.com/matan2288/JS-Sudoko",
			tryItLive: "https://codepen.io/matan-elmaliach/pen/poEgxKZ",
		},
		{
			img: "ProjectsImages/CalculatorImage.png",
			title: "Calculator",
			technoligy1: "",
			technoligy2: "ProgrammingLanguagesIcons/HTML5-Icon.png",
			technoligy3: "ProgrammingLanguagesIcons/CSS3Icon.png",
			technoligy4: "ProgrammingLanguagesIcons/JS-Icon.png",
			technoligy5: "",
			technoligiesDescription: "Built using HTML5, CSS3, Javascript ES6",
			appDescription: "Clean and simple Vanilla JS Calculator.",
			viewSource: "https://github.com/matan2288/JS-Calculator",
			tryItLive: "https://codepen.io/matan-elmaliach/pen/WNxVBax",
		},
		{
			img: "ProjectsImages/TodoImage.png",
			title: "Todo List App",
			technoligy1: "",
			technoligy2: "ProgrammingLanguagesIcons/HTML5-Icon.png",
			technoligy3: "ProgrammingLanguagesIcons/CSS3Icon.png",
			technoligy4: "ProgrammingLanguagesIcons/JS-Icon.png",
			technoligy5: "",
			technoligiesDescription: "Built using HTML5, CSS3, Javascript ES6",
			appDescription:
				"Struggle finding the right Todo App? , You found the right place ! ",
			viewSource: "https://github.com/matan2288/TodoList-App",
			tryItLive: "https://codepen.io/matan-elmaliach/details/eYzqaLG",
		},
	];

	useEffect(() => {
		Aos.init({ duration: 1500 });
	}, []);

	return (
		<div className="section-3-maindiv">
			<h1 id="section3-h1" data-aos="slide-up">
				These are my projects
			</h1>

			<div id="section-3-main-content-parent">
				<div className="section-3-card-container">
					{myProjects.map((myProjectsMapped) => (
						<div
							data-aos="fade-up"
							data-aos-delay="500"
							className="section-3-card-div"
							style={{
								backgroundImage: `url(${myProjectsMapped.img})`,
							}}
						>
							<div class="overlay-main-container">
								<div className="overlay-title">
									<p>{myProjectsMapped.title}</p>
								</div>

								<div className="overlay-technoligiesImages-container">
									<span
										className="overlay-technoligiesImages"
										// style={{ backgroundImage: `url(${myProjectsMapped.technoligy1})` }}
										style={{
											backgroundImage: `url(${myProjectsMapped.technoligy1})`,
										}}
									></span>
									<span
										className="overlay-technoligiesImages"
										style={{
											backgroundImage: `url(${myProjectsMapped.technoligy2})`,
										}}
									></span>
									<span
										className="overlay-technoligiesImages"
										style={{
											backgroundImage: `url(${myProjectsMapped.technoligy3})`,
										}}
									></span>
									<span
										className="overlay-technoligiesImages"
										style={{
											backgroundImage: `url(${myProjectsMapped.technoligy4})`,
										}}
									></span>
									<span
										className="overlay-technoligiesImages"
										style={{
											backgroundImage: `url(${myProjectsMapped.technoligy5})`,
										}}
									></span>
								</div>

								<div className="overlay-technoligiesDescription">
									{myProjectsMapped.technoligiesDescription}
								</div>
								<div className="overlay-appDescription">
									{myProjectsMapped.appDescription}
								</div>

								<div className="overlay-btn-container">
									<button
										className="overlay-btns"
										id="overlay-bt1"
									>
										<a
											href={myProjectsMapped.viewSource}
											target="_blank"
										>
											View Source
										</a>
									</button>

									<button
										className="overlay-btns"
										id="overlay-bt2"
									>
										<a
											href={myProjectsMapped.tryItLive}
											target="_blank"
										>
											Try It Live
										</a>
									</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			<div id="arrow-container-s3">
				<a id="arrow-href" href="#four"></a>
			</div>
		</div>
	);
}

export default Section3;
