const user = JSON.parse(localStorage.getItem("herCareerProfile"));

if (!user) {
    document.body.innerHTML = "<h2 style='padding:50px;'>Please complete your profile first.</h2>";
}

const domains = {

"Web Development": {
industry: "Web development has evolved from static HTML pages to dynamic full-stack applications using React, APIs, cloud computing and AI-powered features.",
skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Git", "REST APIs", "Cloud Deployment"],
projects: [
"Personal Portfolio Website with animations",
"Full Stack E-commerce Website",
"Blog Platform with authentication system"
],
certifications: [
"Meta Front-End Developer",
"Full Stack Web Development Bootcamp",
"AWS Cloud Practitioner"
]
},

"App Development": {
industry: "Mobile app development shifted towards cross-platform development using Flutter and React Native to reduce cost and increase scalability.",
skills: ["Flutter or React Native", "Firebase", "API Integration", "State Management", "UI/UX Design"],
projects: [
"Expense Tracker App",
"Women Safety Application",
"E-learning Mobile App"
],
certifications: [
"Google Associate Android Developer",
"Flutter Certification",
"React Native Certification"
]
},

"Data Science": {
industry: "Data Science now integrates AI models and real-time predictive analytics for business intelligence and automation.",
skills: ["Python", "Pandas", "NumPy", "Machine Learning", "SQL", "Power BI or Tableau"],
projects: [
"Sales Prediction Model",
"Customer Segmentation Analysis",
"Fraud Detection System"
],
certifications: [
"IBM Data Science Professional Certificate",
"Google Data Analytics",
"Machine Learning Specialization"
]
},

"Artificial Intelligence / Machine Learning": {
industry: "AI industry expanded into Deep Learning, NLP, Computer Vision and Generative AI systems.",
skills: ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "NLP", "Model Deployment"],
projects: [
"AI Chatbot",
"Image Recognition System",
"Resume Screening AI"
],
certifications: [
"Deep Learning Specialization",
"AI Engineer Certification",
"Generative AI Certification"
]
},

"Cybersecurity": {
industry: "With increasing cyber threats, organizations now focus on proactive security monitoring and ethical hacking.",
skills: ["Network Security", "Ethical Hacking", "Linux", "Cryptography", "Penetration Testing"],
projects: [
"Password Strength Analyzer",
"Network Vulnerability Scanner",
"Security Monitoring Dashboard"
],
certifications: [
"CEH (Certified Ethical Hacker)",
"CompTIA Security+",
"CISSP"
]
},

"Digital Marketing": {
industry: "Digital marketing evolved into AI-driven analytics, automation and performance-based marketing strategies.",
skills: ["SEO", "Google Ads", "Social Media Marketing", "Content Strategy", "Analytics"],
projects: [
"Complete SEO Audit Report",
"Instagram Marketing Campaign",
"Email Automation Strategy"
],
certifications: [
"Google Digital Marketing",
"HubSpot Marketing Certification",
"Meta Social Media Certification"
]
}

};

const selected = domains[user.targetDomain];

const missingSkills = selected.skills.filter(skill =>
!user.skills.includes(skill.toLowerCase())
);

document.getElementById("slide1").innerHTML = `
<h1>Welcome ${user.name}</h1>
<p>You are transitioning into <strong>${user.targetDomain}</strong> after a career gap of ${user.careerGap} years.</p>
<p>This roadmap is designed to help you confidently rebuild your professional journey.</p>
`;

document.getElementById("slide2").innerHTML = `
<h1>Industry Evolution</h1>
<p>${selected.industry}</p>
<h2>Why Upskilling Is Important</h2>
<p>Technology and tools have changed significantly. To remain competitive, you must update your technical and practical knowledge.</p>
`;

document.getElementById("slide3").innerHTML = `
<h1>Skill Gap Analysis</h1>
<p>You need to focus on these essential skills:</p>
<ul>${missingSkills.map(skill => `<li>${skill}</li>`).join("")}</ul>
`;

document.getElementById("slide4").innerHTML = `
<h1>Projects To Build</h1>
<ul>${selected.projects.map(p => `<li>${p}</li>`).join("")}</ul>

<h2>Recommended Certifications</h2>
<ul>${selected.certifications.map(c => `<li>${c}</li>`).join("")}</ul>
`;

document.getElementById("slide5").innerHTML = `
<h1>6-Month Structured Roadmap</h1>
<ul>
<li>Month 1: Learn Core Fundamentals</li>
<li>Month 2: Practice with Mini Projects</li>
<li>Month 3-4: Build Major Portfolio Projects</li>
<li>Month 5: Complete Certification</li>
<li>Month 6: Resume Optimization and Job Applications</li>
</ul>
<p>Consistency and daily practice are key to success.</p>
`;

let currentSlide = 0;
const slides = document.querySelectorAll(".slide-card");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active", "prev");
        if (i === index) {
            slide.classList.add("active");
        } else if (i < index) {
            slide.classList.add("prev");
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.remove("active");
        if (i === index) dot.classList.add("active");
    });
}

function nextSlide() {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

showSlide(currentSlide);


async function askAI() {

    const question = document.getElementById("userQuestion").value;

    console.log("Sending question:", question);

    try {
        const response = await fetch("http://127.0.0.1:5000/ask-ai", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question,
                domain: "Data Science",
                previous_job: "Teacher"
            })
        });

        console.log("Response received:", response);

        const data = await response.json();

        console.log("AI reply:", data);

        document.getElementById("chatMessages").innerHTML += 
            `<p><strong>You:</strong> ${question}</p>
             <p><strong>AI:</strong> ${data.reply}</p>`;

    } catch (error) {
        console.error("Error occurred:", error);
    }
}


async function askAI() {
    const question = document.getElementById("userQuestion").value;

    try {
        const response = await fetch("http://127.0.0.1:5000/ask-ai", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                question: question,
                domain: "Data Science",       // Replace with user.targetDomain if dynamic
                previous_job: "Teacher"       // Replace with user.previousJob if dynamic
            })
        });

        const data = await response.json();

        document.getElementById("chatMessages").innerHTML += 
            `<p><strong>You:</strong> ${question}</p>
             <p><strong>AI:</strong> ${data.reply}</p>`;

    } catch (error) {
        console.error("Error occurred:", error);
    }
}
