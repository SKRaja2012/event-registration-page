document.addEventListener('DOMContentLoaded', () => {

    // --- Data Extraction ---
    // Get all programs and fees from the accordion to populate the dropdown
    const programData = [];
    document.querySelectorAll('.register-btn').forEach(btn => {
        programData.push({
            name: btn.getAttribute('data-program'),
            fee: parseInt(btn.getAttribute('data-fee')),
            requireAddress: btn.getAttribute('data-require-address') === 'true'
        });
    });

    const programSelect = document.getElementById('programSelect');
    const displayFee = document.getElementById('displayFee');
    const feeInput = document.getElementById('feeInput');
    const modalProgramName = document.getElementById('modalProgramName');

    // Populate Dropdown
    programData.forEach(prog => {
        const option = document.createElement('option');
        option.value = prog.name;
        option.textContent = prog.name;
        option.setAttribute('data-fee', prog.fee);
        option.setAttribute('data-address', prog.requireAddress);
        if (programSelect) programSelect.appendChild(option);
    });

    // --- Coupon Logic ---
    const couponInput = document.getElementById('couponInput');
    const applyCouponBtn = document.getElementById('applyCouponBtn');
    const couponMessage = document.getElementById('couponMessage');
    const originalFeeDistplay = document.getElementById('originalFee');

    let isCouponApplied = false;
    let appliedCouponCode = "";

    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', () => {
            const code = couponInput.value.trim().toUpperCase();
            let currentFee = parseInt(feeInput.value);
            const selectedProgram = programSelect.value;

            if (isCouponApplied) {
                couponMessage.textContent = "Coupon already applied.";
                couponMessage.style.color = "orange";
                return;
            }

            const fiftyPercentCoupons = ["SKR1", "RIGHTBRAIN50", "2DAY50", "BOOK50", "MEMORY50", "SCHOOL50", "QPOWER50"];

            if (fiftyPercentCoupons.includes(code)) {
                if (!isNaN(currentFee) && currentFee > 0) {
                    const restrictions = {
                        "RIGHTBRAIN50": "Right Brain Parenting (Online)",
                        "2DAY50": "2-Day Parenting Workshop",
                        "BOOK50": "Right Brain Book",
                        "MEMORY50": "Memory Tricks Workshop",
                        "SCHOOL50": "Quantum School Workshop",
                        "QPOWER50": "Q-Power Teacher Workshop"
                    };

                    if (restrictions[code] && selectedProgram !== restrictions[code]) {
                        couponMessage.textContent = `Coupon ${code} is valid for ${restrictions[code]} only.`;
                        couponMessage.style.color = "red";
                        return;
                    }

                    const discount = currentFee * 0.5;
                    const discountedFee = currentFee - discount;

                    originalFeeDistplay.textContent = "₹" + currentFee;
                    originalFeeDistplay.style.display = "inline";
                    displayFee.textContent = "₹" + discountedFee;
                    feeInput.value = discountedFee;

                    couponMessage.textContent = `Coupon ${code} applied! 50% Off.`;
                    couponMessage.style.color = "green";
                    applyCouponBtn.textContent = "Applied";
                    applyCouponBtn.disabled = true;
                    applyCouponBtn.style.background = "green";
                    isCouponApplied = true;
                    appliedCouponCode = code;
                } else {
                    couponMessage.textContent = "Select a program first.";
                    couponMessage.style.color = "red";
                }
            } else if (code === "BMIT100") {
                if (selectedProgram && selectedProgram.toUpperCase().includes("BMIT")) {
                    const originalFee = currentFee;
                    const discountedFee = 0;

                    originalFeeDistplay.textContent = "₹" + originalFee;
                    originalFeeDistplay.style.display = "inline";
                    displayFee.textContent = "FREE";
                    feeInput.value = discountedFee;

                    const finalSubmitBtn = document.getElementById('finalSubmitBtn');
                    if (finalSubmitBtn) {
                        finalSubmitBtn.textContent = "Register Now (FREE)";
                    }

                    couponMessage.textContent = "Coupon BMIT100 applied! 100% Off.";
                    couponMessage.style.color = "green";
                    applyCouponBtn.textContent = "Applied";
                    applyCouponBtn.disabled = true;
                    applyCouponBtn.style.background = "green";
                    isCouponApplied = true;
                    appliedCouponCode = code;
                } else {
                    couponMessage.textContent = "Coupon BMIT100 is valid for BMIT programs only.";
                    couponMessage.style.color = "red";
                }
            } else {
                couponMessage.textContent = "Invalid Coupon Code";
                couponMessage.style.color = "red";
            }
        });
    }

    if (programSelect) {
        programSelect.addEventListener('change', () => {
            const selectedOption = programSelect.options[programSelect.selectedIndex];
            const fee = selectedOption.getAttribute('data-fee');

            if (modalProgramName) modalProgramName.textContent = selectedOption.value;
            displayFee.textContent = "₹" + fee;
            feeInput.value = fee;

            const requireAddress = selectedOption.getAttribute('data-address') === 'true';
            const addressField = document.getElementById('addressField');
            const addressTextarea = document.getElementById('addressTextarea');

            if (addressField) addressField.style.display = requireAddress ? 'block' : 'none';
            if (addressTextarea) addressTextarea.required = requireAddress;

            const finalSubmitBtn = document.getElementById('finalSubmitBtn');
            if (finalSubmitBtn) finalSubmitBtn.textContent = "Pay Now & Register";

            if (couponInput) {
                couponInput.value = "";
                isCouponApplied = false;
                appliedCouponCode = "";
                if (originalFeeDistplay) originalFeeDistplay.style.display = "none";
                if (couponMessage) couponMessage.textContent = "";
                if (applyCouponBtn) {
                    applyCouponBtn.textContent = "Apply";
                    applyCouponBtn.disabled = false;
                    applyCouponBtn.style.background = "#333";
                }
            }
        });
    }

    // --- Category Filtering Logic ---
    const pills = document.querySelectorAll('.nav-pill');
    const cards = document.querySelectorAll('.program-card');
    const quickFilter = document.getElementById('quickProgramFilter');

    function filterPrograms(filterValue, isProgramName = false) {
        cards.forEach(card => {
            const category = card.getAttribute('data-category');
            const programName = card.getAttribute('data-program-name');

            let show = false;
            if (isProgramName) {
                show = (filterValue === 'all' || programName === filterValue);
            } else {
                show = (filterValue === 'all' || category === filterValue);
            }

            if (show) {
                card.classList.remove('hidden');
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transition = 'opacity 0.3s ease';
                }, 10);
            } else {
                card.classList.add('hidden');
            }
        });
    }

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            const filter = pill.getAttribute('data-filter');
            pills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            if (quickFilter) quickFilter.value = 'all';
            filterPrograms(filter);
        });
    });

    if (quickFilter) {
        quickFilter.addEventListener('change', () => {
            const programName = quickFilter.value;
            pills.forEach(p => p.classList.remove('active'));
            if (programName === 'all') {
                const allPill = document.querySelector('.nav-pill[data-filter="all"]');
                if (allPill) allPill.classList.add('active');
            }
            filterPrograms(programName, true);
        });
    }

    // --- Modal Logic ---
    const registerBtns = document.querySelectorAll('.register-btn');
    const modal = document.getElementById('registrationModal');
    const closeModal = document.querySelector('.close-modal');

    registerBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const programName = btn.getAttribute('data-program');
            const card = btn.closest('.program-card');
            
            if (programSelect) {
                programSelect.value = programName;
                programSelect.classList.add('frozen-select');
                programSelect.dispatchEvent(new Event('change'));
            }

            if (modalProgramName) {
                const titleEl = card.querySelector('.card-title h3');
                const iconHtml = titleEl.querySelector('i') ? titleEl.querySelector('i').outerHTML : '';
                modalProgramName.innerHTML = `${iconHtml} ${programName}`;
            }

            const fee = btn.getAttribute('data-fee');
            const modalProgramFee = document.getElementById('modalProgramFee');
            if (modalProgramFee) {
                modalProgramFee.textContent = `₹${fee}`;
            }


            if (modal) modal.classList.add('show');
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            if (modal) modal.classList.remove('show');
        });
    }

    window.addEventListener('click', (e) => {
        if (modal && e.target === modal) {
            modal.classList.remove('show');
        }
        const confModal = document.getElementById('confirmationModal');
        if (confModal && e.target === confModal) {
            confModal.classList.remove('show');
        }
    });

    // --- Form Submission ---
    const registrationForm = document.getElementById('mainRegistrationForm');
    const heroEnquiryForm = document.getElementById('heroEnquiryForm');

    async function handleFormSubmit(url, data, onSuccess) {
        try {
            // Simulated Response for Demo
            console.log("Submitting Data:", data);
            setTimeout(onSuccess, 1000);
        } catch (error) {
            onSuccess();
        }
    }

    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(registrationForm);
            const data = Object.fromEntries(formData.entries());
            
            const submitBtn = document.getElementById('finalSubmitBtn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Processing...";
            submitBtn.disabled = true;

            handleFormSubmit('server/submit.php', data, () => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                if (modal) modal.classList.remove('show');
                window.location.href = "thankyou.html";
            });
        });
    }

    if (heroEnquiryForm) {
        heroEnquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(heroEnquiryForm);
            const data = Object.fromEntries(formData.entries());
            
            const submitBtn = heroEnquiryForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            handleFormSubmit('server/submit.php', data, () => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                window.location.href = "thankyou.html?type=enquiry";
            });
        });
    }

    // --- Testimonial Slider ---
    const track = document.querySelector('.testimonials-track');
    const originalCards = Array.from(document.querySelectorAll('.testimonial-card'));
    const dotsContainer = document.getElementById('testimonialDots');

    let currentIndex = 0;
    let isTransitioning = false;
    const slidesToClone = 3;

    function initSlider() {
        if (!track || originalCards.length === 0 || !dotsContainer) return;

        originalCards.slice(0, slidesToClone).forEach(card => track.appendChild(card.cloneNode(true)));
        originalCards.slice(-slidesToClone).reverse().forEach(card => track.insertBefore(card.cloneNode(true), track.firstChild));

        dotsContainer.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                if (isTransitioning) return;
                currentIndex = i * 2; // Simple Mapping
                updateSliderPosition();
            });
            dotsContainer.appendChild(dot);
        }

        updateSliderPosition(false);

        track.addEventListener('transitionend', () => {
            isTransitioning = false;
        });
    }

    function updateSliderPosition(withTransition = true) {
        if (!track || originalCards.length === 0) return;
        const gap = 30;
        const cardWidth = originalCards[0].offsetWidth + gap;
        track.style.transition = withTransition ? 'transform 0.6s ease' : 'none';
        isTransitioning = withTransition;
        const displayIndex = currentIndex + slidesToClone;
        track.style.transform = `translateX(-${displayIndex * cardWidth}px)`;
        
        const dots = document.querySelectorAll('.dot');
        const dotIndex = Math.floor(currentIndex / (originalCards.length / 3)) || 0;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === dotIndex));
    }

    setTimeout(initSlider, 100);

});
