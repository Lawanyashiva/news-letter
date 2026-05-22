// ========== DOM ELEMENTS ==========
const filterButtons = document.querySelectorAll('.filter-btn');
const programCards = document.querySelectorAll('.program-card');
const newsletterForm = document.getElementById('newsletterForm');
const modalNewsletterForm = document.getElementById('modalNewsletterForm');
const consultationForm = document.getElementById('consultationForm');
const programModal = document.getElementById('programModal');
const programModalTitle = document.getElementById('programModalTitle');
const programModalBody = document.getElementById('programModalBody');

// Program data with detailed information
const programDetails = {
    'Antigua & Barbuda': {
        investment: '$100,000 - $250,000',
        timeline: '3-6 months',
        visaFree: '150+ countries',
        description: 'One of the most affordable and flexible Caribbean Citizenship by Investment programs.',
        benefits: [
            'Multiple investment options (NDF donation, real estate, business)',
            'Visa-free access to 150+ countries including UK and Schengen Area',
            'Family-inclusive program (spouse and dependent children)',
            'Citizenship granted to applicant and family members',
            'No residency requirement',
            'Passport obtained within 3-6 months'
        ],
        requirements: [
            'Minimum investment',
            'Background check and due diligence',
            'Health certificates',
            'Police clearance',
            'Proof of source of funds'
        ]
    },
    'Dominica': {
        investment: '$100,000 - $250,000',
        timeline: '2-3 months',
        visaFree: '140+ countries',
        description: 'Trusted and affordable Caribbean citizenship with fast processing and family inclusions.',
        benefits: [
            'Quick turnaround time (2-3 months)',
            'Affordable investment options',
            'Visa-free travel to 140+ countries',
            'Family members included in application',
            'No residency requirement',
            'Dual citizenship allowed'
        ],
        requirements: [
            'Citizenship by Investment investment',
            'Background checks',
            'Medical examination',
            'Criminal record clearance',
            'Source of funds documentation'
        ]
    },
    'Egypt': {
        investment: 'USD 250,000 minimum',
        timeline: '4-6 months',
        visaFree: 'Multiple countries',
        description: "Egypt's Citizenship by Investment program offers fast access with strategic location benefits.",
        benefits: [
            'Gateway to African and Middle Eastern markets',
            'Established program (est. 2020)',
            'Competitive investment amounts',
            'Relatively fast processing',
            'Strategic business location',
            'Regional mobility'
        ],
        requirements: [
            'Minimum investment of USD 250,000',
            'Business plan or investment documentation',
            'Background verification',
            'Medical clearance',
            'Financial statements'
        ]
    },
    'Grenada': {
        investment: '$150,000 - $220,000',
        timeline: '2-4 months',
        visaFree: '145+ countries',
        description: 'Fast-track, family-friendly Caribbean program with strong visa-free access.',
        benefits: [
            'NTF donation or real estate investment options',
            'Fast processing (2-4 months)',
            'Visa-free travel to 145+ countries',
            'Family-friendly program',
            'Caribbean hub location',
            'Competitive pricing'
        ],
        requirements: [
            'NTF donation or property investment',
            'Background check',
            'Health certificate',
            'Police clearance',
            'Source of funds proof'
        ]
    },
    'St. Kitts & Nevis': {
        investment: '$150,000 - $250,000',
        timeline: '3-6 months',
        visaFree: '160+ countries',
        description: "The world's first CBI program (est. 1984) with proven track record and rigorous compliance.",
        benefits: [
            'Pioneer program with 40+ years of experience',
            'Rigorous due diligence and compliance',
            'Visa-free access to 160+ countries',
            'Strong reputation globally',
            'Transparent process',
            'Inheritance rights for descendants'
        ],
        requirements: [
            'Substantial investment or real estate',
            'Comprehensive background checks',
            'Financial audit',
            'Health checks',
            'Character references',
            'Complete due diligence'
        ]
    },
    'Turkey': {
        investment: 'USD 250,000+',
        timeline: '3-4 months',
        visaFree: '192 countries',
        description: 'Citizenship by Investment program established 2017 with flexible investment routes.',
        benefits: [
            'Multiple investment options (real estate, capital)',
            'Gateway to EU and Asia markets',
            'Visa-free access to 192 countries',
            'Family included in application',
            'Business opportunities',
            'Strategic geographic location'
        ],
        requirements: [
            'Real estate investment or capital investment',
            'Clean background',
            'Business documentation',
            'Financial proof',
            'Medical certificates'
        ]
    },
    'Vanuatu': {
        investment: 'USD 130,000 - $180,000',
        timeline: '2-3 months',
        visaFree: '190+ countries',
        description: 'Fast and family-friendly citizenship through one-time donation established 2017.',
        benefits: [
            'One-time donation (no residency required)',
            'Quick processing (2-3 months)',
            'Visa-free travel to 190+ countries',
            'Family members eligible',
            'Affordable investment',
            'No ongoing fees'
        ],
        requirements: [
            'Donation amount',
            'Background verification',
            'Health declaration',
            'Police clearance',
            'Financial documentation'
        ]
    },
    'Nauru': {
        investment: 'USD 100,000 - $130,000',
        timeline: '1-2 months',
        visaFree: '190+ countries',
        description: 'Fast and family-inclusive citizenship through one-time donation with streamlined processing.',
        benefits: [
            'Fastest approval timeline',
            'Most affordable option',
            'Visa-free travel to 190+ countries',
            'Family inclusion',
            'Simple, streamlined process',
            'No physical presence required'
        ],
        requirements: [
            'Donation to government',
            'Basic background check',
            'Identity verification',
            'Police clearance',
            'Health declaration'
        ]
    }
};

// ========== FILTER FUNCTIONALITY ==========
filterButtons.forEach(button => {
    button.addEventListener('click', function () {
        const filterValue = this.getAttribute('data-filter');

        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');

        // Filter cards
        filterCards(filterValue);
    });
});

function filterCards(category) {
    programCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (category === 'all') {
            card.classList.remove('hidden');
            setTimeout(() => card.style.animation = 'fadeInUp 0.6s ease-in-out', 10);
        } else if (cardCategory === category) {
            card.classList.remove('hidden');
            setTimeout(() => card.style.animation = 'fadeInUp 0.6s ease-in-out', 10);
        } else {
            card.classList.add('hidden');
        }
    });
}

// ========== PROGRAM MODAL FUNCTIONALITY ==========
document.querySelectorAll('[data-bs-target="#programModal"]').forEach(button => {
    button.addEventListener('click', function () {
        const programName = this.getAttribute('data-program');
        const details = programDetails[programName];

        programModalTitle.textContent = programName + ' Citizenship Program';

        let html = `
            <div class="program-detail">
                <p>${details.description}</p>
                
                <div class="row mt-3 mb-3">
                    <div class="col-md-6">
                        <h6 class="text-primary"><i class="fas fa-dollar-sign"></i> Investment</h6>
                        <p>${details.investment}</p>
                    </div>
                    <div class="col-md-6">
                        <h6 class="text-primary"><i class="fas fa-clock"></i> Timeline</h6>
                        <p>${details.timeline}</p>
                    </div>
                </div>
                
                <div class="row mb-3">
                    <div class="col-12">
                        <h6 class="text-primary"><i class="fas fa-globe"></i> Visa-Free Countries</h6>
                        <p>${details.visaFree}</p>
                    </div>
                </div>
                
                <h6 class="text-primary mt-3">Key Benefits:</h6>
                <ul>
        `;

        details.benefits.forEach(benefit => {
            html += `<li>${benefit}</li>`;
        });

        html += `
                </ul>
                
                <h6 class="text-primary mt-3">Requirements:</h6>
                <ul>
        `;

        details.requirements.forEach(requirement => {
            html += `<li>${requirement}</li>`;
        });

        html += `
                </ul>
            </div>
        `;

        programModalBody.innerHTML = html;
    });
});

// ========== FORM HANDLING ==========
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleNewsletterSubmission('Main Form');
    });
}

if (modalNewsletterForm) {
    modalNewsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleNewsletterSubmission('Modal Form');
    });
}

if (consultationForm) {
    consultationForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleConsultationSubmission();
    });
}

function handleNewsletterSubmission(formSource) {
    const formData = {
        source: formSource,
        timestamp: new Date().toLocaleString(),
        message: `Newsletter subscription received from ${formSource}`
    };

    console.log('Newsletter Submission:', formData);

    // Store in localStorage for demonstration
    const submissions = JSON.parse(localStorage.getItem('newsletterSubmissions') || '[]');
    submissions.push(formData);
    localStorage.setItem('newsletterSubmissions', JSON.stringify(submissions));

    // Show success message
    showSuccessMessage('Thank you for subscribing! Check your email for confirmation.');

    // Reset form
    if (formSource === 'Main Form') {
        newsletterForm.reset();
    } else {
        modalNewsletterForm.reset();
        // Close modal
        const modal = document.getElementById('newsletterModal');
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) bsModal.hide();
    }
}

function handleConsultationSubmission() {
    const name = document.getElementById('consultName').value;
    const email = document.getElementById('consultEmail').value;
    const phone = document.getElementById('consultPhone').value;
    const program = document.getElementById('consultProgram').value;
    const message = document.getElementById('consultMessage').value;

    const formData = {
        name,
        email,
        phone,
        program,
        message,
        timestamp: new Date().toLocaleString()
    };

    console.log('Consultation Booking:', formData);

    // Store in localStorage for demonstration
    const bookings = JSON.parse(localStorage.getItem('consultationBookings') || '[]');
    bookings.push(formData);
    localStorage.setItem('consultationBookings', JSON.stringify(bookings));

    // Show success message
    showSuccessMessage('Consultation booked successfully! We will contact you soon.');

    // Reset and close form
    consultationForm.reset();
    const modal = document.getElementById('consultationModal');
    const bsModal = bootstrap.Modal.getInstance(modal);
    if (bsModal) bsModal.hide();
}

// ========== SUCCESS MESSAGE NOTIFICATION ==========
function showSuccessMessage(message) {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show';
    alert.setAttribute('role', 'alert');
    alert.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Add to page
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(alert, container.firstChild);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        alert.style.animation = 'fadeOut 0.5s ease-in-out';
        setTimeout(() => alert.remove(), 500);
    }, 5000);
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards for animation on scroll
document.querySelectorAll('.program-card, .benefit-item, .testimonial-card, .highlight-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-in-out, transform 0.6s ease-in-out';
    observer.observe(element);
});

// ========== SMOOTH SCROLL ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80; // Account for sticky navbar

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========== NAVBAR ACTIVE STATE ON SCROLL ==========
window.addEventListener('scroll', function () {
    let current = '';

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========== ADD FADE OUT ANIMATION ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
    
    .alert {
        margin-top: 1rem;
        animation: fadeInUp 0.5s ease-in-out;
    }
`;
document.head.appendChild(style);

// ========== FORM INPUT VALIDATION ==========
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]{10,}$/;
    return re.test(phone.trim());
}

// Add real-time validation to forms
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', function () {
        if (this.value && !validateEmail(this.value)) {
            this.classList.add('is-invalid');
        } else {
            this.classList.remove('is-invalid');
        }
    });
});

// ========== LAZY LOADING IMAGES ==========
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', function () {
    document.body.style.opacity = '1';
});

// ========== KEYBOARD NAVIGATION ==========
document.addEventListener('keydown', function (e) {
    // Close modals on Escape key
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) bsModal.hide();
        });
    }
});

// ========== LOCAL STORAGE DATA MANAGEMENT ==========
// Function to retrieve all submissions (for admin purposes)
function getAllSubmissions() {
    return {
        newsletters: JSON.parse(localStorage.getItem('newsletterSubmissions') || '[]'),
        consultations: JSON.parse(localStorage.getItem('consultationBookings') || '[]')
    };
}

// Function to clear submissions (for testing)
function clearAllSubmissions() {
    localStorage.removeItem('newsletterSubmissions');
    localStorage.removeItem('consultationBookings');
    console.log('All submissions cleared.');
}

// Make functions available globally for console debugging
window.getAllSubmissions = getAllSubmissions;
window.clearAllSubmissions = clearAllSubmissions;

// ========== DOCUMENT READY EQUIVALENT ==========
document.addEventListener('DOMContentLoaded', function () {
    console.log('Newsletter website loaded successfully!');

    // Initialize tooltips if needed
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Log available features
    console.log('Features:');
    console.log('- Use getAllSubmissions() to view all form submissions');
    console.log('- Use clearAllSubmissions() to clear stored data');
    console.log('- Try the filtering, forms, and responsive design');
});

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== ACCESSIBILITY ENHANCEMENTS ==========
// Add skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#programs';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: #000;
    color: #fff;
    padding: 8px;
    text-decoration: none;
    z-index: 100;
`;

skipLink.addEventListener('focus', function () {
    this.style.top = '0';
});

skipLink.addEventListener('blur', function () {
    this.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);
