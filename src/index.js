import "./styles.css";
import { homeTab } from "./home";
import { navBar } from "./nav";
import { menuTab } from "./menu";
import { contact } from "./contact";

const buttons = [...document.querySelectorAll("button")];
const content = document.querySelector("#content");
navBar();

homeTab();
buttons[0].addEventListener("click", () => {
    content.innerHTML = "";
    homeTab();
})
buttons[1].addEventListener("click", () => {
    content.innerHTML = "";
    menuTab();
})
buttons[2].addEventListener("click", () => {
    content.innerHTML = "";
    contact();
})


