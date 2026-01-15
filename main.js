const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("mouseenter", () => {
        link.style.transform = "scale(1.1)";
    });

    link.addEventListener("mouseleave", () => {
        link.style.transform = "scale(1)";
    });
});
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", e => {
        if (link.href.includes(window.location.origin)) {
            e.preventDefault();
            document.body.classList.add("fade-out");

            setTimeout(() => {
                window.location = link.href;
            }, 400);
        }
    });
});
