function showDistrictInfo() {
    const district = document.getElementById("districtSelect").value;
    const infoSection = document.getElementById("infoSection");

    infoSection.innerHTML = `
        <h2>${district} District</h2>
        <div class="place-block"><strong>Famous Places:</strong> ${data[district].places}</div>
        <div class="place-block"><strong>Famous Foods:</strong> ${data[district].food}</div>
        <div class="place-block"><strong>Culture:</strong> ${data[district].culture}</div>
        <div class="place-block"><strong>Temples:</strong> ${data[district].temples}</div>
    `;
}
function openTab(tabId) {

    // Hide all tab content
    let contents = document.querySelectorAll(".tab-content");
    contents.forEach(content => content.classList.remove("active"));

    // Remove active from buttons
    let buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(button => button.classList.remove("active"));

    // Show selected tab
    document.getElementById(tabId).classList.add("active");

    // Highlight active button
    event.target.classList.add("active");
}


let slides = document.querySelectorAll(".slide");
let index = 0;

function changeSlide() {
    slides.forEach(slide => slide.classList.remove("active"));
    index++;
    if (index >= slides.length) {
        index = 0;
    }
    slides[index].classList.add("active");
}

setInterval(changeSlide, 3000);

function exploreNow() {
    alert("Start Exploring Karnataka!");
}

function goToDistrictPage() {

    let district = document.getElementById("districtSelect").value;

    if (district !== "") {

        // Convert to lowercase
        let fileName = district.toLowerCase()

            // Remove spaces (Bengaluru Urban → bengaluruurban)
            .replace(/\s+/g, "")

            // Remove special characters if any
            .replace(/[^a-z]/g, "");

        window.location.href = fileName + ".html";
    }
}
fetch("header.html")
  .then(response => response.text())
  .then(data => {
      document.getElementById("video-container").innerHTML = data;
  });
