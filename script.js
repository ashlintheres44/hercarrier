document.addEventListener("mousemove", function(e) {
    const image = document.querySelector(".hero-image img");
    if(image){
        let x = (window.innerWidth / 2 - e.pageX) / 50;
        let y = (window.innerHeight / 2 - e.pageY) / 50;
        image.style.transform = `translate(${x}px, ${y}px)`;
    }
});
window.addEventListener("scroll", function(){
    document.querySelectorAll(".feature").forEach(feature => {
        const position = feature.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if(position < screenPosition){
            feature.classList.add("show");
        }
    });
});


document.addEventListener("DOMContentLoaded", function () {

    const resumeInput = document.getElementById("resume");

    if (resumeInput) {
        resumeInput.addEventListener("change", function () {
            const file = this.files[0];
            if (file) {
                document.getElementById("fileName").innerText =
                    "Selected: " + file.name;
            }
        });
    }

    const inputs = document.querySelectorAll("input, select");

    inputs.forEach(input => {
        input.addEventListener("input", calculateCompletion);
    });

});

function toggleJobFields() {
    const employed = document.querySelector('input[name="employed"]:checked');
    const jobSection = document.getElementById("jobSection");

    if (employed && employed.value === "Yes") {
        jobSection.style.display = "block";
    } else {
        jobSection.style.display = "none";
    }
}

function calculateCompletion() {

    let filled = 0;
    let total = 5;

    if (document.getElementById("name").value) filled++;
    if (document.getElementById("qualification").value) filled++;
    if (document.getElementById("technical").value) filled++;
    if (document.getElementById("careerType").value) filled++;
    if (document.getElementById("gap").value) filled++;

    let percentage = (filled / total) * 100;

    document.getElementById("completion").innerText =
        "Profile Completion: " + percentage + "%";
}

function saveProfile() {

    const resumeFile = document.getElementById("resume").files[0];
    const employed = document.querySelector('input[name="employed"]:checked');

    const profile = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        age: document.getElementById("age").value,
        employed: employed ? employed.value : "Not specified",
        jobDomain: document.getElementById("jobDomain").value,
        experience: document.getElementById("experience").value,
        lastRole: document.getElementById("lastRole").value,
        qualification: document.getElementById("qualification").value,
        field: document.getElementById("field").value,
        technical: document.getElementById("technical").value,
        soft: document.getElementById("soft").value,
        gap: document.getElementById("gap").value,
        careerType: document.getElementById("careerType").value,
        resume: resumeFile ? resumeFile.name : "No Resume Uploaded"
    };

    localStorage.setItem("profile", JSON.stringify(profile));

    alert("Profile Saved Successfully!");
    window.location.href = "dashboard.html";
}
