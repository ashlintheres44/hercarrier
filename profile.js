document.getElementById("profileForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const workedBefore = document.getElementById("workedBefore").value;

    const profileData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        age: document.getElementById("age").value,
        careerGap: document.getElementById("careerGap").value,
        workedBefore: workedBefore,
        previousField: workedBefore === "Yes" 
                        ? document.getElementById("previousField").value 
                        : "",
        previousJob: workedBefore === "Yes" 
                        ? document.getElementById("previousJob").value 
                        : "",
        targetDomain: document.getElementById("targetDomain").value,
        skills: document.getElementById("skills").value
                    .split(",")
                    .map(skill => skill.trim().toLowerCase())
    };

    localStorage.setItem("herCareerProfile", JSON.stringify(profileData));

    window.location.href = "roadmap.html";
});
