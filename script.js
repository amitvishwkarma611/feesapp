// Language detection and storage
const DEFAULT_LANGUAGE = 'en';

function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function setUrlParameter(name, value) {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set(name, value);
    
    // Update URL without reloading
    const newUrl = window.location.pathname + '?' + urlParams.toString() + window.location.hash;
    window.history.replaceState({}, '', newUrl);
}

function getStoredLanguage() {
    // Check URL parameter first, then localStorage, then browser language, then default
    const urlLang = getUrlParameter('lang');
    if (urlLang && translations[urlLang]) {
        return urlLang;
    }
    return localStorage.getItem('preferredLanguage') || DEFAULT_LANGUAGE;
}

function storeLanguage(language) {
    localStorage.setItem('preferredLanguage', language);
}

function changeLanguage(language) {
    storeLanguage(language);
    
    // Update URL parameter
    setUrlParameter('lang', language);
    
    // Add fade out effect before translation
    document.body.style.opacity = '0.8';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
        translatePage(language);
        
        // Update the language selector
        const selector = document.getElementById('languageSelector');
        if (selector) {
            selector.value = language;
        }
        
        // Fade back in after translation
        document.body.style.opacity = '1';
    }, 150);
}

// Translation data
const translations = {
    en: {
        nav_features: 'Features',
        nav_pricing: 'Pricing',
        nav_contact: 'Contact',
        nav_trial_btn: 'Start Free Trial',
        hero_title: 'Coaching Classes ke liye<br>Fees ka Smart & Tension-Free Solution',
        hero_subtitle: 'Fees, Students, Expenses aur Reports —<br>sab ek hi jagah, bina Excel ke.',
        hero_cta_trial: 'Start 7-Day Free Trial',
        hero_cta_download: 'Download App',
        hero_cta_whatsapp: 'WhatsApp Demo',
        hero_trust_line: '₹499 / माह • No Credit Card • Cancel Anytime',
        problem_heading: 'Fees ka hisaab rakhna mushkil ho gaya hai?',
        problem_diary: 'Diary, Excel aur WhatsApp sab mix ho gaya hai',
        problem_pending: 'Pending fees yaad nahi rehti',
        problem_receipt: 'Parents baar-baar receipt maangte hain',
        problem_profit: 'Monthly profit clear nahi hota',
        problem_desc1: 'Important information scattered across different platforms',
        problem_desc2: 'Difficulty tracking which students haven\'t paid',
        problem_desc3: 'Constant requests for fee receipts from parents',
        problem_desc4: 'Hard to calculate actual profits and expenses',
        solution_heading: 'Ek App, Poora Control',
        solution_desc: 'A smart Fees Management App jo coaching owners ko daily fees, students aur expenses ka complete control deta hai.',
        feature_dashboard: 'Live Dashboard',
        feature_dashboard_desc: 'Total, Pending, Collection',
        feature_receipts: 'Professional Fee Receipts',
        feature_receipts_desc: 'PDF',
        feature_tracking: 'Student-wise Fee Tracking',
        feature_tracking_desc: 'Individual student records',
        feature_expense: 'Expense & Profit Analysis',
        feature_expense_desc: 'Track expenses and calculate profits',
        feature_cloud: 'Cloud Safe Data',
        feature_cloud_desc: 'Secure cloud storage',
        feature_reports: 'Monthly & Yearly Reports',
        feature_reports_desc: 'Detailed financial reports',
        features_heading: 'App ke Important Features',
        feature_students: 'Total Students & Fees Overview',
        feature_students_desc: 'Complete view of all students and their fee status',
        feature_pending: 'Pending Fees Highlight',
        feature_pending_desc: 'Clear indication of outstanding payments',
        feature_collection: 'Monthly Collection Graph',
        feature_collection_desc: 'Visual representation of fee collections',
        feature_expense_trend: 'Expense Trend Analysis',
        feature_expense_trend_desc: 'Track and analyze expenses over time',
        feature_printable: 'Printable Receipts',
        feature_printable_desc: 'Professional receipts for parents',
        feature_attendance: 'Attendance & Salary',
        feature_attendance_desc: 'Track attendance and manage salaries',
        pricing_heading: 'Simple & Affordable Pricing',
        pricing_price: '₹499',
        pricing_per_month: '/ month',
        pricing_trial: 'No Credit Card Required for Free Trial',
        pricing_unlimited: 'Unlimited Students',
        pricing_reports: 'All Reports',
        pricing_receipts: 'Receipt Printing',
        pricing_support: 'WhatsApp Support',
        pricing_cancel: 'Cancel Anytime',
        pricing_cta: 'Start Free Trial',
        preview_heading: 'App Kaise Kaam Karta Hai',
        preview_dashboard: 'Dashboard',
        preview_dashboard_desc: 'Fees ka live overview',
        preview_receipt: 'Fee Receipt',
        preview_receipt_desc: 'Parents ko turant receipt',
        preview_expense: 'Expenses',
        preview_expense_desc: 'Profit clearly dikhe',
        preview_student: 'Student Profile',
        preview_student_desc: 'Har student ka complete record',
        testimonials_heading: 'Coaching Owners kya kehte hain?',
        testimonial_1: '"Ab fees ka tension khatam. Pending aur profit dono clear dikhte hain."',
        testimonial_author_1: 'Verified Coaching Owner',
        testimonial_2: '“Fees tracking time 70% kam ho gaya.”',
        testimonial_author_2: '— Tuition Center, Delhi',
        testimonial_3: '“Profit calculation aur expense tracking ke liye perfect hai.”',
        testimonial_author_3: '— Institute Owner, Karnataka',
        cta_heading: 'Aaj hi Free Trial shuru karein<br>aur fees ka tension khatam karein',
        cta_btn_trial: 'Start Free Trial',
        cta_btn_download: 'Download App',
        cta_btn_support: 'WhatsApp Support',
        footer_about: 'About Fees Management App',
        footer_privacy: 'Privacy Policy',
        footer_terms: 'Terms & Conditions',
        footer_contact: 'Contact',
        footer_support: 'WhatsApp Support',
        footer_email: 'Email Support',
        footer_call: 'Call Us',
        footer_copyright: '© 2026 Fees Management App. All rights reserved.'
    },
    hi: {
        nav_features: 'विशेषताएँ',
        nav_pricing: 'मूल्य निर्धारण',
        nav_contact: 'संपर्क करें',
        nav_trial_btn: 'नि:शुल्क परीक्षण प्रारंभ करें',
        hero_title: 'कोचिंग क्लासेस के लिए<br>फीस का स्मार्ट & तनाव-मुक्त समाधान',
        hero_subtitle: 'फीस, छात्र, खर्च और रिपोर्टें —<br>सब कुछ एक ही जगह, बिना एक्सेल के।',
        hero_cta_trial: '7-दिवसीय नि:शुल्क परीक्षण प्रारंभ करें',
        hero_cta_download: 'फीस प्रबंधन ऐप डाउनलोड करें',
        hero_cta_whatsapp: 'व्हाट्सएप डेमो',
        hero_trust_line: '₹499 / महीना • कोई क्रेडिट कार्ड नहीं • कभी भी रद्द करें',
        problem_heading: 'फीस का हिसाब रखना मुश्किल हो गया है?',
        problem_diary: 'डायरी, एक्सेल और व्हाट्सएप सब मिल गया है',
        problem_pending: 'लंबित फीस याद नहीं रहती है',
        problem_receipt: 'माता-पिता बार-बार रसीद मांगते हैं',
        problem_profit: 'मासिक लाभ स्पष्ट नहीं होता है',
        problem_desc1: 'विभिन्न प्लेटफार्मों पर महत्वपूर्ण जानकारी बिखरी हुई है',
        problem_desc2: 'यह ट्रैक करने में कठिनाई होती है कि कौन से छात्रों ने भुगतान नहीं किया है',
        problem_desc3: 'माता-पिता से फीस रसीद के लिए लगातार अनुरोध',
        problem_desc4: 'वास्तविक लाभ और खर्च की गणना करना कठिन है',
        solution_heading: 'एक ऐप, पूरा नियंत्रण',
        solution_desc: 'एक स्मार्ट फीस प्रबंधन ऐप जो कोचिंग मालिकों को दैनिक फीस, छात्रों और खर्चों पर पूर्ण नियंत्रण देता है।',
        feature_dashboard: 'लाइव डैशबोर्ड',
        feature_dashboard_desc: 'कुल, लंबित, संग्रह',
        feature_receipts: 'व्यावसायिक फीस रसीदें',
        feature_receipts_desc: 'पीडीएफ',
        feature_tracking: 'छात्र-वार फीस ट्रैकिंग',
        feature_tracking_desc: 'व्यक्तिगत छात्र रिकॉर्ड',
        feature_expense: 'व्यय और लाभ विश्लेषण',
        feature_expense_desc: 'व्यय को ट्रैक करें और लाभ की गणना करें',
        feature_cloud: 'क्लाउड सुरक्षित डेटा',
        feature_cloud_desc: 'सुरक्षित क्लाउड संग्रहण',
        feature_reports: 'मासिक और वार्षिक रिपोर्टें',
        feature_reports_desc: 'विस्तृत वित्तीय रिपोर्टें',
        features_heading: 'ऐप की महत्वपूर्ण विशेषताएँ',
        feature_students: 'कुल छात्र और फीस अवलोकन',
        feature_students_desc: 'सभी छात्रों और उनकी फीस स्थिति का पूरा दृश्य',
        feature_pending: 'लंबित फीस हाइलाइट',
        feature_pending_desc: 'अवितरित भुगतानों का स्पष्ट संकेत',
        feature_collection: 'मासिक संग्रह ग्राफ',
        feature_collection_desc: 'फीस संग्रह का दृश्य प्रतिनिधित्व',
        feature_expense_trend: 'व्यय प्रवृत्ति विश्लेषण',
        feature_expense_trend_desc: 'समय के साथ खर्चों को ट्रैक और विश्लेषण करें',
        feature_printable: 'प्रिंट योग्य रसीदें',
        feature_printable_desc: 'माता-पिता के लिए व्यावसायिक रसीदें',
        feature_attendance: 'उपस्थिति और वेतन',
        feature_attendance_desc: 'उपस्थिति ट्रैक करें और वेतन प्रबंधित करें',
        pricing_heading: 'सरल और किफायती मूल्य निर्धारण',
        pricing_price: '₹499 / महीना',
        pricing_per_month: '/ महीना',
        pricing_trial: 'नि:शुल्क परीक्षण के लिए कोई क्रेडिट कार्ड आवश्यक नहीं',
        pricing_unlimited: 'असीमित छात्र',
        pricing_reports: 'सभी रिपोर्टें',
        pricing_receipts: 'रसीद मुद्रण',
        pricing_support: 'व्हाट्सएप समर्थन',
        pricing_cancel: 'कभी भी रद्द करें',
        pricing_cta: 'नि:शुल्क परीक्षण प्रारंभ करें',
        preview_heading: 'ऐप कैसे काम करता है',
        preview_dashboard: 'डैशबोर्ड',
        preview_dashboard_desc: 'फीस का लाइव अवलोकन',
        preview_receipt: 'फीस रसीद',
        preview_receipt_desc: 'माता-पिता को त्वरित रसीद',
        preview_expense: 'खर्च',
        preview_expense_desc: 'लाभ स्पष्ट रूप से दिखाई देता है',
        preview_student: 'छात्र प्रोफ़ाइल',
        preview_student_desc: 'प्रत्येक छात्र का पूर्ण रिकॉर्ड',
        testimonials_heading: 'कोचिंग मालिक क्या कहते हैं?',
        testimonial_1: '"अब फीस का तनाव खत्म। लंबित और लाभ दोनों स्पष्ट रूप से दिखाई देते हैं।"',
        testimonial_author_1: 'सत्यापित कोचिंग मालिक',
        testimonial_2: '"फीस ट्रैकिंग समय 70% कम हो गया।"',
        testimonial_author_2: '— ट्यूशन सेंटर, दिल्ली',
        testimonial_3: '"लाभ की गणना और व्यय ट्रैकिंग के लिए बिल्कुल सही है।"',
        testimonial_author_3: '— संस्थान मालिक, कर्नाटक',
        cta_heading: 'आज ही नि:शुल्क परीक्षण प्रारंभ करें<br>और फीस का तनाव समाप्त करें',
        cta_btn_trial: 'नि:शुल्क परीक्षण प्रारंभ करें',
        cta_btn_download: 'ऐप डाउनलोड करें',
        cta_btn_support: 'व्हाट्सएप समर्थन',
        footer_about: 'फीस प्रबंधन ऐप के बारे में',
        footer_privacy: 'गोपनीयता नीति',
        footer_terms: 'नियम एवं शर्तें',
        footer_contact: 'संपर्क करें',
        footer_support: 'व्हाट्सएप समर्थन',
        footer_email: 'ईमेल समर्थन',
        footer_call: 'हमें कॉल करें',
        footer_copyright: '© 2026 फीस प्रबंधन ऐप। सर्वाधिकार सुरक्षित।'
    }
};

// Translation function with optimized performance
function translatePage(lang) {
    // Cache the translation data for the selected language
    const langTranslations = translations[lang] || translations[DEFAULT_LANGUAGE];
    
    // Use requestAnimationFrame for better performance
    requestAnimationFrame(() => {
        const elements = document.querySelectorAll('[data-translate]');
        
        // Process elements in batches to avoid blocking the main thread
        const batchSize = 20;
        let index = 0;
        
        function processBatch() {
            const endIndex = Math.min(index + batchSize, elements.length);
            
            for (let i = index; i < endIndex; i++) {
                const element = elements[i];
                const key = element.getAttribute('data-translate');
                
                if (langTranslations[key]) {
                    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                        element.placeholder = langTranslations[key];
                    } else {
                        // Check if translation contains HTML tags
                        if (langTranslations[key].includes('<br>') || langTranslations[key].includes('<strong>') || langTranslations[key].includes('<em>')) {
                            element.innerHTML = langTranslations[key];
                        } else {
                            element.textContent = langTranslations[key];
                        }
                    }
                }
            }
            
            index = endIndex;
            
            if (index < elements.length) {
                requestAnimationFrame(processBatch);
            }
        }
        
        processBatch();
    });
}

// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    // Set the initial language based on stored preference or browser language
    const storedLang = getStoredLanguage();
    const browserLang = navigator.language.substring(0, 2);
    const initialLang = storedLang || browserLang || DEFAULT_LANGUAGE;
    
    // Store the language preference
    storeLanguage(initialLang);
    
    lucide.createIcons();
    
    // Translate the page content
    translatePage(initialLang);
    
    // Set the language selector to the appropriate value
    const selector = document.getElementById('languageSelector');
    if (selector) {
        selector.value = initialLang;
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Button hover effects enhancement
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // CTA button functionality
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-whatsapp, .btn-secondary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            
            // Add animation effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle different button actions
            if (buttonText.includes('Start Free Trial')) {
                // Show install web app prompt
                if (deferredPrompt) {
                    // Trigger the install prompt
                    deferredPrompt.prompt();
                    deferredPrompt.userChoice.then((choiceResult) => {
                        if (choiceResult.outcome === 'accepted') {
                            console.log('User accepted the install prompt');
                        } else {
                            console.log('User dismissed the install prompt');
                            // Fallback to opening the URL in a new tab
                            window.open('https://feesrecordmanager12.vercel.app', '_blank');
                        }
                        deferredPrompt = null;
                    });
                } else {
                    // If no deferred prompt, try to navigate to the site
                    // where the install banner might appear
                    window.open('https://feesrecordmanager12.vercel.app', '_blank');
                }
            } else if (buttonText.includes('Download App')) {
                // For demo purposes, show an alert
                alert(`Thank you for your interest! ${buttonText} feature would be implemented in the actual app.`);
            } else if (buttonText.includes('WhatsApp Demo')) {
                // Open WhatsApp with a message
                const whatsappUrl = 'https://wa.me/919999999999?text=Hello,%20I%20am%20interested%20in%20the%20Fees%20Management%20App.';
                window.open(whatsappUrl, '_blank');
            }
        });
    });

    // Feature card hover effects
    const featureCards = document.querySelectorAll('.feature-card, .key-feature-card, .problem-card, .preview-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Pricing card animation
    const pricingCard = document.querySelector('.pricing-card');
    if (pricingCard) {
        pricingCard.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        pricingCard.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for fade-in animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Initialize first section as visible
    const firstSection = document.querySelector('section');
    if (firstSection) {
        firstSection.style.opacity = '1';
        firstSection.style.transform = 'translateY(0)';
    }

    // Variable to store the deferred prompt
    let deferredPrompt;
    
    // Listen for the beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent the mini-infobar from appearing on mobile
        e.preventDefault();
        // Stash the event so it can be triggered later
        deferredPrompt = e;
        console.log('Install prompt deferred');
    });
    
    // Add scroll event for navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        // Show/hide sticky trial button based on scroll position
        const stickyTrialBtn = document.querySelector('.sticky-trial');
        const floatingWABtn = document.querySelector('.floating-whatsapp');
        
        if (window.scrollY > 300) {
            if (stickyTrialBtn) stickyTrialBtn.style.display = 'flex';
            if (floatingWABtn) floatingWABtn.style.display = 'flex';
        } else {
            if (stickyTrialBtn) stickyTrialBtn.style.display = 'none';
            if (floatingWABtn) floatingWABtn.style.display = 'none';
        }
    });

    // Mobile menu toggle functionality (if needed in future)
    const mobileMenuButton = document.createElement('button');
    mobileMenuButton.classList.add('mobile-menu-btn');
    mobileMenuButton.innerHTML = '☰';
    mobileMenuButton.style.display = 'none';
    
    // Add mobile responsiveness for future enhancement
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    mediaQuery.addListener(handleMobileChange);
    handleMobileChange(mediaQuery);
});

function handleMobileChange(mediaQuery) {
    if (mediaQuery.matches) {
        // Mobile styles
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.style.display = 'none';
        }
    } else {
        // Desktop styles
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.style.display = 'flex';
        }
    }
}

// Utility function for smooth scrolling to section
function scrollToSection(sectionId) {
    const targetSection = document.querySelector(sectionId);
    if (targetSection) {
        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Function to handle form submissions (if added in future)
function handleSubmit(event) {
    event.preventDefault();
    // Form handling logic would go here
    console.log('Form submitted');
}

// Initialize any additional components
function init() {
    console.log('Fees Management App Marketing Website initialized');
}

// Run initialization
init();