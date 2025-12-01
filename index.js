document.getElementById("reveal").addEventListener("click", () => {
    // Show the #love div
    document.getElementById("love").style.display = "block";
    
    // Optionally hide the button itself if it was outside
     document.getElementById("reveal").style.display = "none";

     document.body.style.backgroundColor = "pink";

    // Change h1 color
     document.querySelector("#kait h1").style.color = "purple";
});