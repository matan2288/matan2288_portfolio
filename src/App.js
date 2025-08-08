import "./App.css";
import Navbar from "./Components/Navbar/Navbar.js";
import MainSection from "./Components/MainSection/MainSection.js";
import Section2 from "./Components/Section2/Section2.js";
import Section3 from "./Components/Section3/Section3.js";
import Section4 from "./Components/Section4/Section4.js";
import Footer from "./Components/Footer/Footer.js";
import $ from "jquery";
import Sidebar from "./Components/Sidebar/Sidebar.js";

function App() {
	$(document).on("click", "a[href^=\\#]", function () {
		$("html, body").animate(
			{
				scrollTop: $(
					'section[data-target="' + this.hash.slice(1) + '"]'
				).offset().top,
			},
			500
		);
		return false;
	});

	return (
		<div id="app-main-container">
			<Sidebar />

			<Navbar
				className="news"
				onClick={() => {
					$(".news").hide();
				}}
			/>

			<section class="one" data-target="one">
				<MainSection />
			</section>

			<section class="two" data-target="two">
				<Section2 />
			</section>

			<section class="three" data-target="three">
				<Section3 />
			</section>

			<section class="four" data-target="four">
				<Section4 />
			</section>

			<Footer />
		</div>
	);
}

export default App;
