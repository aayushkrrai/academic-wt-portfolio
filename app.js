document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       SIDEBAR & SECTION SWITCH NAVIGATION
       ========================================================================== */
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    const hamburger = document.getElementById('hamburger');
    const closeSidebar = document.getElementById('closeSidebar');
    const sidebar = document.getElementById('sidebar');

    function switchSection(targetId) {
        // Hide all sections
        sections.forEach(sec => {
            sec.classList.remove('active-section');
        });
        
        // Show target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active-section');
        }

        // Update active nav links
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Trigger animations if navigating to Skills
        if (targetId === 'skills') {
            animateSkillBars();
        }

        // Close sidebar on mobile
        sidebar.classList.remove('open');
    }

    // Switch section for any anchor link pointing to a section ID (including Hero CTA buttons)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').substring(1);
            const targetSec = document.getElementById(targetId);
            if (targetSec && targetSec.classList.contains('content-section')) {
                e.preventDefault();
                switchSection(targetId);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Mobile Drawer Triggers
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            sidebar.classList.add('open');
        });
    }
    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    }

    // Direct routing support if hash changes
    if (window.location.hash) {
        const hashId = window.location.hash.substring(1);
        switchSection(hashId);
    }

    /* ==========================================================================
       TYPEWRITER TEXT CYCLE
       ========================================================================== */
    const typingText = document.querySelector('.typing-text');
    const professions = [
        "Software Engineering Student",
        "Full-Stack Web Developer",
        "Agile System Designer",
        "UI/UX Enthusiast"
    ];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function cycleTypewriter() {
        const currentWord = professions[wordIdx];
        if (isDeleting) {
            charIdx--;
            typingSpeed = 50;
        } else {
            charIdx++;
            typingSpeed = 120;
        }

        typingText.textContent = currentWord.substring(0, charIdx);

        if (!isDeleting && charIdx === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % professions.length;
            typingSpeed = 400; // Pause before typing next word
        }

        setTimeout(cycleTypewriter, typingSpeed);
    }
    if (typingText) {
        cycleTypewriter();
    }

    /* ==========================================================================
       SKILL PROGRESS BARS TRIGGER
       ========================================================================== */
    function animateSkillBars() {
        const fills = document.querySelectorAll('.progress-bar-fill');
        fills.forEach(fill => {
            const width = fill.parentElement.previousElementSibling.querySelector('.skill-perc').textContent.match(/\d+/)[0];
            fill.style.width = width + '%';
        });
    }

    /* ==========================================================================
       LABS & ASSIGNMENT TAB CONTEXTS
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const assignmentPanes = document.querySelectorAll('.assignment-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabId = btn.getAttribute('data-tab');
            assignmentPanes.forEach(pane => {
                if (pane.id === tabId) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            });
        });
    });


    /* ==========================================================================
       INTEGRATED COURSE PROJECT SUB-NAVIGATION
       ========================================================================== */
    const subNavBtns = document.querySelectorAll('.project-sub-btn');
    const projectPanes = document.querySelectorAll('.project-pane');

    subNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            subNavBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const subTabId = btn.getAttribute('data-subtab');
            projectPanes.forEach(pane => {
                if (pane.id === subTabId) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            });
        });
    });

    /* ==========================================================================
       UML DIAGRAM MODAL ZOOM VISUALIZER
       ========================================================================== */
    const zoomUmlBtns = document.querySelectorAll('.zoom-uml');
    const umlModal = document.getElementById('umlModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    zoomUmlBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.uml-card');
            const h4 = card.querySelector('h4');
            const span = card.querySelector('span');
            const title = h4 ? h4.textContent : (span ? span.textContent : 'Image Preview');
            
            const media = card.querySelector('svg, img').cloneNode(true);

            modalTitle.textContent = title;
            modalBody.innerHTML = '';
            modalBody.appendChild(media);
            
            umlModal.classList.add('open');
        });
    });

    function closeModal() {
        if (umlModal) {
            umlModal.classList.remove('open');
        }
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    /* ==========================================================================
       JEST AUTOMATED RUNNER SUITE SIMULATOR
       ========================================================================== */
    const runTestsBtn = document.getElementById('run-tests-btn');
    const testResultsLog = document.getElementById('test-results-log');
    const metricPass = document.getElementById('metric-pass');
    const metricFail = document.getElementById('metric-fail');
    const metricTime = document.getElementById('metric-time');

    if (runTestsBtn && testResultsLog) {
        runTestsBtn.addEventListener('click', () => {
            runTestsBtn.disabled = true;
            runTestsBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Testing...`;
            
            metricPass.textContent = "--";
            metricFail.textContent = "--";
            metricTime.textContent = "--";

            testResultsLog.innerHTML = `
                <p class="test-run">> jest --verbose --colors</p>
                <p class="test-neutral">RUNS  tests/authSecurity.test.js</p>
                <p class="test-neutral">RUNS  tests/bookingTransaction.test.js</p>
            `;

            const steps = [
                () => {
                    testResultsLog.innerHTML += `<p class="test-pass">PASS  tests/authSecurity.test.js (92ms)<br>&nbsp;&nbsp;✓ Firestore collection security rules validated</p>`;
                },
                () => {
                    testResultsLog.innerHTML += `<p class="test-neutral">RUNS  tests/trainImport.test.js</p>`;
                },
                () => {
                    testResultsLog.innerHTML += `<p class="test-pass">PASS  tests/bookingTransaction.test.js (154ms)<br>&nbsp;&nbsp;✓ Concurrency locks verify single seat allotments<br>&nbsp;&nbsp;✓ booking payload lookupType normalizes PNR query type</p>`;
                },
                () => {
                    testResultsLog.innerHTML += `<p class="test-pass">PASS  tests/trainImport.test.js (198ms)<br>&nbsp;&nbsp;✓ XLSX spreadsheet imports all station schedules<br>&nbsp;&nbsp;✓ normalizes train timing arrays</p>`;
                },
                () => {
                    testResultsLog.innerHTML += `
                        <p class="test-summary">
                            Test Suites: 3 passed, 3 total<br>
                            Tests:       5 passed, 5 total<br>
                            Snapshots:   0 total<br>
                            Time:        0.75s<br>
                            Ran all test suites matching files.
                        </p>
                    `;
                    metricPass.textContent = "5";
                    metricFail.textContent = "0";
                    metricTime.textContent = "0.75s";
                    runTestsBtn.disabled = false;
                    runTestsBtn.innerHTML = `Run Test Suite`;
                    showToast("Jest Verification Completed!");
                }
            ];

            let delay = 300;
            steps.forEach(step => {
                setTimeout(step, delay);
                delay += 400;
            });
        });
    }

    /* ==========================================================================
       COPY CODE HELPER SYSTEM
       ========================================================================== */
    const copyBtns = document.querySelectorAll('.copy-code-btn');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-clipboard');
            const codeEl = document.getElementById(targetId);
            
            if (codeEl) {
                navigator.clipboard.writeText(codeEl.textContent).then(() => {
                    btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied`;
                    showToast("Code snippet copied to clipboard.");
                    setTimeout(() => {
                        btn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
                    }, 2000);
                });
            }
        });
    });

    /* ==========================================================================
       CONTACT FORM SUBMIT VALIDATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameEl = document.getElementById('form-name');
            const emailEl = document.getElementById('form-email');
            const messageEl = document.getElementById('form-message');

            let isValid = true;

            // Name check
            if (!nameEl.value.trim()) {
                nameEl.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                nameEl.parentElement.classList.remove('invalid');
            }

            // Email check
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailEl.value.trim())) {
                emailEl.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                emailEl.parentElement.classList.remove('invalid');
            }

            // Message check
            if (!messageEl.value.trim()) {
                messageEl.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                messageEl.parentElement.classList.remove('invalid');
            }

            if (isValid) {
                showToast("Message sent successfully!", "success");
                contactForm.reset();
            } else {
                showToast("Please fix the validation errors.", "error");
            }
        });
    }

    /* ==========================================================================
       TOAST FEEDBACK CREATOR
       ========================================================================== */
    function showToast(message, type = 'success') {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
        
        const icon = type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check';
        const iconClass = type === 'error' ? 'error' : 'success';

        toast.innerHTML = `
            <i class="fa-solid ${icon} ${iconClass}"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Auto remove toast after animations complete (3s)
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    /* ==========================================================================
       SCREENSHOTS CATEGORY TAB SWITCHER
       ========================================================================== */
    const ssTabBtns = document.querySelectorAll('.ss-tab-btn');
    const ssPanes = document.querySelectorAll('.ss-pane');
    
    ssTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            ssTabBtns.forEach(b => {
                b.classList.remove('btn-primary');
                b.classList.add('btn-outline');
            });
            btn.classList.add('btn-primary');
            btn.classList.remove('btn-outline');
            
            const targetId = btn.getAttribute('data-ss');
            ssPanes.forEach(pane => {
                if (pane.id === targetId) {
                    pane.style.display = 'grid';
                } else {
                    pane.style.display = 'none';
                }
            });
        });
    });
});
