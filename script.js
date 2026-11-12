console.log("bonjour");
const boutonTheme = document.querySelector("#bouton-theme");
console.log("boutonTheme");
boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("sombre")
    document.body.classList.contains("sombre")
    document.querySelector("header").classList.toggle("sombre")
    document.querySelector("header").classList.contains("sombre")
    document.querySelector("main").classList.toggle("sombre")
    document.querySelector("main").classList.contains("sombre")
    if (document.body.classList.contains("sombre")){
       document.body.classList.remove("sombre");
        boutonTheme.textContent ="mode sombre";
    }
        
    else {
        document.body.classList.add("sombre");
        textContent ="mode clair";
    }
})


