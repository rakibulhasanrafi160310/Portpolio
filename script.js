// Theme Toggle (default = light professional theme, toggle switches to dark)

const modeBtn = document.getElementById("mode-btn");

modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        modeBtn.innerHTML = '<i class="fas fa-sun"></i> <span>Light Mode</span>';
    }else{
        modeBtn.innerHTML = '<i class="fas fa-moon"></i> <span>Dark Mode</span>';
    }
});


// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior:"smooth"
            });
        }

    });

});


// Active Nav Link on Scroll

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".side-nav a");

const setActiveLink = () => {

    let current = sections[0].id;

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if(top < window.innerHeight / 2){
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });

};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);


// Animate Skill Bars when Skills section is in view

const skillSection = document.getElementById("skills");
let skillsAnimated = false;

const animateSkills = () => {

    if(skillsAnimated || !skillSection) return;

    const top = skillSection.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
        document.querySelectorAll(".skill-fill").forEach(fill => {
            fill.style.width = fill.style.width;
        });
        skillsAnimated = true;
    }

};

// Skill bars already have inline width set via HTML; trigger a reflow-based transition
window.addEventListener("load", () => {
    document.querySelectorAll(".skill-fill").forEach(fill => {
        const targetWidth = fill.style.width;
        fill.style.width = "0";
        requestAnimationFrame(() => {
            setTimeout(() => {
                fill.style.width = targetWidth;
            }, 300);
        });
    });
});


// Fade-in Animation for Sections

const fadeEls = document.querySelectorAll("section, .project-card, .timeline-item");

const revealOnScroll = () => {

    fadeEls.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 80){
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });

};

fadeEls.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = ".7s ease";
});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
