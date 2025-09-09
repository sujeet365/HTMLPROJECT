  const box = document.getElementById("box");
    const imageContainer = document.getElementById("imageContainer");
    const closeBtn = document.getElementById("closeBtn");

    
    box.addEventListener("click", () => {
      box.textContent = "Gritter";
      imageContainer.style.display = "block";
    });

   
    closeBtn.addEventListener("click", () => {
      imageContainer.style.display = "none";
      box.textContent = "Click Me"; 
    });