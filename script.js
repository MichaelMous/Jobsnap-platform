
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    const successMsg = document.getElementById("successMsg");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (successMsg) {
            successMsg.style.display = "block";
        }
        contactForm.reset();
    });
}


(function () {
    if (!localStorage.getItem('loggedInUser')) {
        document.body.classList.add('is-guest');
    }
})();
function checkLoginStatus() {
    const isSubfolder = window.location.pathname.includes('/Profiles-Resumes/') || window.location.pathname.includes('/Single-Jobs-Pages/');
    const basePath = isSubfolder ? '../' : '';
    const authContainer = document.querySelector('.login-register') || document.querySelector('.login-register-second');
    const loggedInUserString = localStorage.getItem('loggedInUser');
    const DEFAULT_AVATAR = 'Images/Profiles/default-avatar.png';

    const createAccountBanner = document.getElementById('create-account-banner');
    const authChoiceSection = document.getElementById('auth-choice-section');
    const featuredCandidatesHeader = document.querySelector('.featured-candidates');
    const featuredCandidatesSlider = document.querySelector('.candidate-slider-wrapper');
    const featuredCandidatesBullets = document.getElementById('candidateSliderBullets');

    if (loggedInUserString && authContainer) {
        const user = JSON.parse(loggedInUserString);
        const userAvatar = user.avatar || DEFAULT_AVATAR;
        const initial = user.email.charAt(0).toUpperCase();


        if (user.type === 'employer') {
            const findJobsLink = document.querySelector('nav a.nav__link[href$="Find-Jobs.html"]');

            const alreadyModified = document.querySelector('nav a.nav__link[href$="Candidates.html"]');

            if (findJobsLink && !alreadyModified) {
                const originalListItem = findJobsLink.parentElement;

                findJobsLink.textContent = 'Candidates';
                findJobsLink.href = basePath + 'Candidates.html';

                const findJobsItem = document.createElement('li');
                findJobsItem.className = 'nav__item';
                findJobsItem.innerHTML = `<a class="nav__link" href="${basePath}Find-Jobs.html">Find Jobs</a>`;

                const postJobItem = document.createElement('li');
                postJobItem.className = 'nav__item';
                postJobItem.innerHTML = `<a class="nav__link" href="${basePath}Post-Job.html">Post Job</a>`;

                originalListItem.after(findJobsItem, postJobItem);
            }
        }


        if (user.type === 'candidate') {
            if (featuredCandidatesHeader) {
                featuredCandidatesHeader.style.display = 'none';
            }
            if (featuredCandidatesSlider) {
                featuredCandidatesSlider.style.display = 'none';
            }
            if (featuredCandidatesBullets) {
                featuredCandidatesBullets.style.display = 'none';
            }
        }

        authContainer.innerHTML = '';
        authContainer.style.border = 'none';
        authContainer.style.background = 'none';
        authContainer.style.width = 'auto';

        const profileMenuHTML = `
            <div id="profileMenuContainer" class="relative flex items-center h-full">
                <button id="profileIconBtn">
                    ${userAvatar === DEFAULT_AVATAR ?
                `<span>${initial}</span>` :
                `<img src="${userAvatar}" alt="Profile" class="nav-profile-avatar">`
            }
                </button>
                <div id="profileDropdown">
                    <div class="dropdown-header">
                        <p class="text-sm text-gray-500">Signed in as</p>
                        <p class="text-sm font-medium text-gray-900 truncate" title="${user.email}">${user.email}</p>
                    </div>
<a href="${basePath}Profile.html">My Profile</a>                    <button id="logoutBtn">Logout</button>
                </div>
            </div>
        `;
        authContainer.innerHTML = profileMenuHTML;

        document.getElementById('logoutBtn').addEventListener('click', () => {
            localStorage.removeItem('loggedInUser');
            window.location.href = '/Index.html';
        });

        // HIDE BANNER
        if (createAccountBanner) {
            createAccountBanner.style.display = 'none';
        }
        if (authChoiceSection) {
            authChoiceSection.style.display = 'none';
        }

    } else {
        // USER NOT LOGGED IN 
        if (createAccountBanner) {
            createAccountBanner.style.display = 'block';
        }
        if (authChoiceSection) {
            authChoiceSection.style.display = 'block';
        }
        if (featuredCandidatesHeader) {
            featuredCandidatesHeader.style.display = 'flex';
        }
        if (featuredCandidatesSlider) {
            featuredCandidatesSlider.style.display = 'block';
        }
        if (featuredCandidatesBullets) {
            featuredCandidatesBullets.style.display = 'block';
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {

    checkLoginStatus();


    const openModal = document.querySelector(".apply-container");

    if (openModal) {
        const jobId = document.body.getAttribute('data-job-id');
        const applyContainer = document.querySelector(".apply-container");

        function updateUserWithAppliedJob(jobId) {
            let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
            let allUsers = JSON.parse(localStorage.getItem("users")) || [];

            if (!loggedInUser.appliedJobs) {
                loggedInUser.appliedJobs = [];
            }
            if (!loggedInUser.appliedJobs.includes(jobId)) {
                loggedInUser.appliedJobs.push(jobId);
            }

            const userIndex = allUsers.findIndex(u => u.email === loggedInUser.email);
            if (userIndex !== -1) {
                allUsers[userIndex] = loggedInUser;
            }

            localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
            localStorage.setItem("users", JSON.stringify(allUsers));
        }

        function setButtonToApplied() {
            applyContainer.querySelector("h4").textContent = "Applied";
            applyContainer.classList.add("applied");
            const parentLink = applyContainer.closest('a');
            if (parentLink) {
                parentLink.style.pointerEvents = "none";
            }
        }

        const loggedInUserString = localStorage.getItem("loggedInUser");
        if (loggedInUserString) {
            const user = JSON.parse(loggedInUserString);

            if (user.type === 'employer') {
                openModal.innerHTML = '<h4>Employers cannot apply.</h4>';
                openModal.style.cssText = 'cursor: default !important; pointer-events: none; background-color: #fff3cd; border-color: #ffeeba; color: #856404; text-align: center;';
                return;
            }

            if (user.appliedJobs && user.appliedJobs.includes(jobId)) {
                setButtonToApplied();
            }
        }

        const closeModal = document.getElementById("closeModal");
        const modalOverlay = document.getElementById("jobApplyOverlay");
        const fileInput = document.getElementById("fileInput");
        const uploadBoxPrompt = document.getElementById("uploadBoxPrompt");
        const fileName = document.getElementById("fileName");
        const messageBox = document.querySelector(".message-box");
        const terms = document.getElementById("terms");
        const applyBtn = document.querySelector(".apply-btn");
        const successMessage = document.getElementById("successMessage");

        function checkUserCV() {
            const loggedInUserString = localStorage.getItem("loggedInUser");
            if (!loggedInUserString) return;
            const user = JSON.parse(loggedInUserString);

            if (user.resumes && user.resumes.length > 0) {
                if (uploadBoxPrompt) uploadBoxPrompt.style.display = "none";
                const filenamesString = user.resumes.map(resume => resume.filename).join(', ');
                fileName.textContent = `Using CV on file: ${filenamesString}`;
                fileName.style.color = "#1e88e5";
                fileName.style.fontWeight = "bold";

            } else {
                if (uploadBoxPrompt) uploadBoxPrompt.style.display = "block";
                fileName.textContent = "";
                fileName.style.color = "";
                fileName.style.fontWeight = "";
            }
        }

        openModal.addEventListener("click", (e) => {
            e.preventDefault();
            const isLoggedIn = localStorage.getItem("loggedInUser");

            if (!isLoggedIn) {
                if (confirm("You need an account to apply. Would you like to log in or register now?")) {
                    let loginPath = window.location.pathname.includes('/Single-Jobs-Pages/') ? '../Login-Register.html' : 'Login-Register.html';
                    window.location.href = loginPath;
                }
            } else if (!applyContainer.classList.contains("applied")) {
                checkUserCV();
                modalOverlay.style.display = "flex";
            }
        });

        if (applyBtn) {
            applyBtn.addEventListener("click", (e) => {
                e.preventDefault();
                if (!applyBtn.disabled) {
                    updateUserWithAppliedJob(jobId);
                    successMessage.style.display = "block";
                    modalOverlay.style.display = "none";
                    setButtonToApplied();
                }
            });
        }


        if (closeModal) {
            const closeTheModal = () => modalOverlay.style.display = "none";
            closeModal.addEventListener("click", closeTheModal);
            window.addEventListener("click", (e) => { if (e.target === modalOverlay) closeTheModal(); });
        }

        if (fileInput) {
            fileInput.addEventListener("change", () => {
                if (fileInput.files.length > 0) {
                    if (uploadBoxPrompt) uploadBoxPrompt.style.display = 'none';
                    fileName.textContent = fileInput.files[0].name;
                    fileName.style.color = '#333';
                    fileName.style.fontWeight = 'normal';
                } else {
                    checkUserCV();
                }
                validateForm();
            });
        }


        function validateForm() {
            const user = JSON.parse(localStorage.getItem("loggedInUser") || "{}");
            const isCvReady = (user.resumes && user.resumes.length > 0) || (fileInput && fileInput.files.length > 0);
            if (applyBtn) {
                applyBtn.disabled = !(isCvReady && messageBox.value.trim() !== "" && terms.checked);
            }
        }

        if (messageBox && terms) {
            messageBox.addEventListener("input", validateForm);
            terms.addEventListener("change", validateForm);
            validateForm();
        }
    }


    // BACK TO TOP BUTTON
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.title = 'Back to Top';
    document.body.appendChild(backToTopBtn);

    function toggleBackToTop() {
        if (window.pageYOffset > 100) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }

    backToTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', toggleBackToTop);
    toggleBackToTop();


    /* HAMBURGER MENU */
    const navEl = document.querySelector('.nav-second');
    const hamburgerEl = document.querySelector('.hamburger-second');
    const navItemEls = document.querySelectorAll('.nav__item');

    if (hamburgerEl && navEl) {
        hamburgerEl.addEventListener('click', () => {
            navEl.classList.toggle('nav--open');
            hamburgerEl.classList.toggle('hamburger--open');
        });

        navItemEls.forEach(navItemEl => {
            navItemEl.addEventListener('click', () => {
                navEl.classList.remove('nav--open');
                hamburgerEl.classList.remove('hamburger--open');
            });
        });
    }

    /* SCROLLER  */
    const scrollList = document.getElementById('scroll-list');
    if (scrollList) {
        scrollList.innerHTML += scrollList.innerHTML;
        scrollList.innerHTML += scrollList.innerHTML;
    }

    /* SCROLL ANIMATION  */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    const hiddenElements = document.querySelectorAll('.scroll-animate, .popular-categories');
    hiddenElements.forEach((el) => observer.observe(el));

    /* PROFILE SLIDESHOW */
    (function () {
        const slider = document.getElementById('candidateSlider');
        const cards = slider?.querySelectorAll('.image-container');
        const bulletsContainer = document.getElementById('candidateSliderBullets');

        if (!slider || !cards || !bulletsContainer) return;

        const visible = 4;
        const gap = 38;
        const cardWidth = 290;
        const total = cards.length;
        const maxSteps = total - visible;
        let current = 0;

        slider.style.display = 'flex';
        slider.style.transition = 'transform 0.4s ease';
        cards.forEach(card => card.style.flex = `0 0 ${cardWidth}px`);

        for (let i = 0; i <= maxSteps; i++) {
            const bullet = document.createElement('span');
            bullet.className = 'slider-bullet' + (i === 0 ? ' active' : '');
            bullet.addEventListener('click', () => {
                current = i;
                updateSlider();
            });
            bulletsContainer.appendChild(bullet);
        }

        function updateSlider() {
            const offset = current * (cardWidth + gap);
            slider.style.transform = `translateX(-${offset}px)`;
            bulletsContainer.querySelectorAll('.slider-bullet').forEach((b, i) =>
                b.classList.toggle('active', i === current)
            );
        }
    })();

    /* TESTIMONIALS SLIDESHOW*/
    (function () {
        const slider = document.getElementById('testimonialsSlider');
        const cards = slider?.querySelectorAll('.testone');
        const bulletsContainer = document.getElementById('testimonialSliderBullets');

        if (!slider || !cards || !bulletsContainer) return;

        const visible = 2;
        const gap = 30;
        const cardWidth = 640;
        const total = cards.length;
        const maxSteps = Math.ceil(total / visible) - 1;
        let current = 0;

        slider.style.transition = 'transform 0.4s ease';
        slider.style.display = 'flex';
        cards.forEach(card => card.style.flex = `0 0 ${cardWidth}px`);

        for (let i = 0; i <= maxSteps; i++) {
            const bullet = document.createElement('span');
            bullet.className = 'slider-bullet' + (i === 0 ? ' active' : '');
            bullet.addEventListener('click', () => {
                current = i;
                updateSlider();
            });
            bulletsContainer.appendChild(bullet);
        }

        function updateSlider() {
            const offset = current * (cardWidth * visible + gap * visible);
            slider.style.transform = `translateX(-${offset}px)`;
            bulletsContainer.querySelectorAll('.slider-bullet').forEach((b, i) =>
                b.classList.toggle('active', i === current)
            );
        }
    })();

    /* ACTIVE USER COUNTDOWN */
    const createOdometer = (el, value) => {
        if (!el) return;
        const odometer = new Odometer({
            el: el,
            value: 0,
        });

        let hasRun = false;
        const options = { threshold: [0, 0.9] };
        const callback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !hasRun) {
                    odometer.update(value);
                    hasRun = true;
                }
            });
        };
        const observer = new IntersectionObserver(callback, options);
        observer.observe(el);
    };

    createOdometer(document.querySelector(".subscribers-odometer"), 3);
    createOdometer(document.querySelector(".videos-odometer"), 15);
    createOdometer(document.querySelector(".projects-odometer"), 10);

    /* FORM HELPERS */
    window.togglePassword = function (id) {
        const input = document.getElementById(id);
        input.type = input.type === "password" ? "text" : "password";
    };

    window.toggleUserType = function (type) {
        const candidateBtn = document.getElementById("candidateBtn");
        const employerBtn = document.getElementById("employerBtn");
        const userTypeInput = document.getElementById("userType");

        if (type === "candidate") {
            candidateBtn.classList.remove("bg-blue-100", "text-blue-600");
            candidateBtn.classList.add("bg-blue-600", "text-white");
            employerBtn.classList.remove("bg-blue-600", "text-white");
            employerBtn.classList.add("bg-blue-100", "text-blue-600");
            userTypeInput.value = "candidate";
        } else {
            employerBtn.classList.remove("bg-blue-100", "text-blue-600");
            employerBtn.classList.add("bg-blue-600", "text-white");
            candidateBtn.classList.remove("bg-blue-600", "text-white");
            candidateBtn.classList.add("bg-blue-100", "text-blue-600");
            userTypeInput.value = "employer";
        }
    };
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function (event) {
            event.preventDefault();

            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const userType = document.getElementById('userType').value;

            let users = JSON.parse(localStorage.getItem('users')) || [];

            const userExists = users.find(user => user.email === email);
            if (userExists) {
                alert('An account with this email already exists. Please log in.');
                return;
            }

            const newUser = {
                email: email,
                password: password,
            };

            users.push(newUser);

            localStorage.setItem('users', JSON.stringify(users));

            alert('✅ Registration successful! Please log in to continue.');
        });
    }
});

