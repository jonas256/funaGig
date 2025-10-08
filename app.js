/**
 * FUNAGIG - COMPLETE JAVASCRIPT SOLUTION
 * ======================================
 * 
 * This file contains all JavaScript functionality for the FunaGig platform.
 * It handles user authentication, form validation, dynamic UI updates, and 
 * all interactive elements across all 19 HTML files.
 * 
 * FEATURES IMPLEMENTED:
 * - User authentication (Student & Business)
 * - Session management
 * - Form validation & handling
 * - Dynamic content updates
 * - Navigation & routing
 * - Data persistence (localStorage)
 * - Responsive behavior
 * - Error handling & user feedback
 */

// =============================================================================
// CONFIGURATION & CONSTANTS
// =============================================================================

/**
 * Application Configuration
 * Contains all constants and default values used throughout the application
 */
const CONFIG = {
    // User roles
    ROLES: {
        STUDENT: 'student',
        BUSINESS: 'business'
    },

    // Application statuses
    STATUS: {
        PENDING: 'pending',
        VIEWED: 'viewed',
        ACCEPTED: 'accepted',
        REJECTED: 'rejected',
        IN_PROGRESS: 'in_progress',
        COMPLETED: 'completed'
    },

    // Gig types
    GIG_TYPES: {
        ONE_TIME: 'one_time',
        PART_TIME: 'part_time',
        FULL_TIME: 'full_time'
    },

    // LocalStorage keys
    STORAGE_KEYS: {
        CURRENT_USER: 'funagig_current_user',
        USERS: 'funagig_users',
        GIGS: 'funagig_gigs',
        APPLICATIONS: 'funagig_applications'
    },

    // Default data for demo purposes
    DEFAULT_DATA: {
        SKILLS: ['Web Development', 'Graphic Design', 'Data Analysis', 'Content Writing', 'Social Media', 'Marketing', 'Tutoring'],
        INDUSTRIES: ['Technology', 'Retail', 'Finance', 'Education', 'Healthcare', 'Entertainment']
    }
};

// =============================================================================
// CORE APPLICATION SETUP
// =============================================================================

/**
 * Main Application Controller
 * Initializes the application and manages core functionality
 */
class FunaGigApp {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    /**
     * Initialize the application
     * Called when the page loads to set up all functionality
     */
    init() {
        console.log('🚀 FunaGig App Initializing...');

        // Load current user session
        this.loadCurrentUser();

        // Initialize all modules
        this.initAuthentication();
        this.initNavigation();
        this.initForms();
        this.initDynamicContent();
        this.initUIInteractions();

        // Set up demo data if needed
        this.initializeDemoData();

        console.log('✅ FunaGig App Ready!');
    }

    /**
     * Load current user from localStorage
     * Restores user session if they were previously logged in
     */
    loadCurrentUser() {
        const userData = localStorage.getItem(CONFIG.STORAGE_KEYS.CURRENT_USER);
        if (userData) {
            this.currentUser = JSON.parse(userData);
            console.log(`👤 User loaded: ${this.currentUser.name}`);
        }
    }

    /**
     * Initialize demo data for first-time users
     * Creates sample gigs, users, and applications for demonstration
     */
    initializeDemoData() {
        // Check if data already exists
        if (!localStorage.getItem(CONFIG.STORAGE_KEYS.USERS)) {
            this.createDemoData();
        }
    }

    /**
     * Create comprehensive demo data for the platform
     */
    createDemoData() {
        const demoUsers = [{
                id: 1,
                role: CONFIG.ROLES.STUDENT,
                name: 'Katusiime Moreen',
                email: 'katusiimemoreen@gmail.com',
                phone: '+256 756 678 890',
                university: 'Mbarara University of Science and Technology',
                major: 'Computer Science',
                year: '2nd Year',
                skills: ['Web Development', 'Graphic Design', 'Data Analysis', 'Content Writing', 'Social Media'],
                availability: 'Available Part-Time (10–20 hrs/week)',
                joined: '2024'
            },
            {
                id: 2,
                role: CONFIG.ROLES.BUSINESS,
                name: 'Tech Solutions Inc.',
                email: 'contact@techsolutions.com',
                industry: 'Technology',
                location: '123 Innovation Drive, Tech City',
                website: 'www.techsolutions.com',
                employees: '50–100',
                established: '2015'
            }
        ];

        const demoGigs = [{
                id: 1,
                title: 'Social Media Management for Campus Event',
                description: 'Looking for a student to manage social media and event promotions.',
                type: CONFIG.GIG_TYPES.ONE_TIME,
                skills: ['Social Media'],
                location: 'On-Campus',
                compensation: 'sh.200,000',
                deadline: '2024-08-15',
                businessId: 2,
                status: 'open'
            },
            {
                id: 2,
                title: 'Graphic Design for Student Club',
                description: 'Create promotional materials for annual exhibition.',
                type: CONFIG.GIG_TYPES.ONE_TIME,
                skills: ['Design'],
                location: 'Remote',
                compensation: 'sh.150,000',
                deadline: '2024-08-20',
                businessId: 2,
                status: 'open'
            }
        ];

        // Save demo data to localStorage
        localStorage.setItem(CONFIG.STORAGE_KEYS.USERS, JSON.stringify(demoUsers));
        localStorage.setItem(CONFIG.STORAGE_KEYS.GIGS, JSON.stringify(demoGigs));
        localStorage.setItem(CONFIG.STORAGE_KEYS.APPLICATIONS, JSON.stringify([]));

        console.log('📊 Demo data created successfully');
    }
}

// =============================================================================
// AUTHENTICATION MODULE
// =============================================================================

/**
 * Authentication System
 * Handles user login, logout, registration, and session management
 */
class AuthenticationSystem {
    constructor(app) {
        this.app = app;
    }

    /**
     * Initialize authentication functionality
     * Sets up login forms, registration, and session management
     */
    initAuthentication() {
        this.setupLoginForms();
        this.setupRegistrationForms();
        this.setupLogoutHandlers();
        this.updateAuthUI();
    }

    /**
     * Set up login form handlers across all pages
     */
    setupLoginForms() {
        document.addEventListener('submit', (e) => {
            if (e.target.matches('form')) {
                const form = e.target;
                if (form.querySelector('input[type="password"]')) {
                    e.preventDefault();
                    this.handleLogin(form);
                }
            }
        });

        // Handle login buttons with onclick handlers
        document.addEventListener('click', (e) => {
            if (e.target.matches('.btn[onclick*="location.href"]')) {
                e.preventDefault();
                this.handleQuickLogin();
            }
        });
    }

    /**
     * Handle user login
     * @param {HTMLFormElement} form - The login form element
     */
    handleLogin(form) {
        const email = form.querySelector('input[type="email"], input[placeholder*="email"]') ? .value;
        const password = form.querySelector('input[type="password"]') ? .value;

        // Basic validation
        if (!email || !password) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        // Simulate authentication (in real app, this would call an API)
        const users = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.USERS) || '[]');
        const user = users.find(u => u.email === email);

        if (user) {
            // Successful login
            this.app.currentUser = user;
            localStorage.setItem(CONFIG.STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
            this.showMessage('Login successful!', 'success');
            this.redirectAfterLogin(user);
        } else {
            // Failed login
            this.showMessage('Invalid email or password', 'error');
        }
    }

    /**
     * Quick login for demo purposes
     * Bypasses form filling for faster testing
     */
    handleQuickLogin() {
        const users = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.USERS) || '[]');
        const student = users.find(u => u.role === CONFIG.ROLES.STUDENT);

        if (student) {
            this.app.currentUser = student;
            localStorage.setItem(CONFIG.STORAGE_KEYS.CURRENT_USER, JSON.stringify(student));
            this.showMessage(`Welcome back, ${student.name}!`, 'success');
            this.redirectAfterLogin(student);
        }
    }

    /**
     * Redirect user to appropriate page after login based on their role
     * @param {Object} user - The logged-in user object
     */
    redirectAfterLogin(user) {
        setTimeout(() => {
            if (user.role === CONFIG.ROLES.STUDENT) {
                window.location.href = 'student-dashboard.html';
            } else {
                window.location.href = 'business-profile.html';
            }
        }, 1000);
    }

    /**
     * Set up registration form handlers
     */
    setupRegistrationForms() {
        document.addEventListener('submit', (e) => {
            if (e.target.matches('form')) {
                const form = e.target;
                if (form.querySelector('a[href*="signup"]') || form.action.includes('signup')) {
                    e.preventDefault();
                    this.handleRegistration(form);
                }
            }
        });
    }

    /**
     * Handle user registration
     * @param {HTMLFormElement} form - The registration form element
     */
    handleRegistration(form) {
        const formData = this.extractFormData(form);

        // Validate required fields
        if (!this.validateRegistration(formData)) {
            return;
        }

        // Create new user
        const newUser = this.createUserFromFormData(formData);
        this.saveUser(newUser);

        // Auto-login after registration
        this.app.currentUser = newUser;
        localStorage.setItem(CONFIG.STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));

        this.showMessage('Registration successful!', 'success');
        this.redirectAfterLogin(newUser);
    }

    /**
     * Extract data from registration form
     * @param {HTMLFormElement} form - The form element
     * @returns {Object} Form data as key-value pairs
     */
    extractFormData(form) {
        const data = {};
        const inputs = form.querySelectorAll('input, select, textarea');

        inputs.forEach(input => {
            if (input.name || input.id) {
                const key = input.name || input.id;
                if (input.type === 'checkbox') {
                    data[key] = input.checked;
                } else {
                    data[key] = input.value;
                }
            }
        });

        return data;
    }

    /**
     * Validate registration form data
     * @param {Object} formData - The form data to validate
     * @returns {boolean} True if validation passes
     */
    validateRegistration(formData) {
        // Check required fields
        const required = ['email', 'password'];
        for (let field of required) {
            if (!formData[field]) {
                this.showMessage(`Please fill in the ${field} field`, 'error');
                return false;
            }
        }

        // Check agreement boxes
        if (!formData.agreeTerms && !formData.agreePrivacy) {
            this.showMessage('Please agree to the Terms and Privacy Policy', 'error');
            return false;
        }

        return true;
    }

    /**
     * Create user object from form data
     * @param {Object} formData - The form data
     * @returns {Object} New user object
     */
    createUserFromFormData(formData) {
        const users = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.USERS) || '[]');
        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

        // Determine role based on form context
        let role = CONFIG.ROLES.STUDENT;
        if (window.location.href.includes('business') || formData.industry) {
            role = CONFIG.ROLES.BUSINESS;
        }

        return {
            id: newId,
            role: role,
            name: formData.name || formData.contactPerson || 'New User',
            email: formData.email,
            ...formData
        };
    }

    /**
     * Save new user to localStorage
     * @param {Object} user - The user object to save
     */
    saveUser(user) {
        const users = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.USERS) || '[]');
        users.push(user);
        localStorage.setItem(CONFIG.STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    /**
     * Set up logout functionality
     */
    setupLogoutHandlers() {
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[href*="index.html"], a[href*="logout"]') ||
                e.target.textContent.includes('Log out')) {
                e.preventDefault();
                this.handleLogout();
            }
        });
    }

    /**
     * Handle user logout
     * Clears session and redirects to homepage
     */
    handleLogout() {
        this.app.currentUser = null;
        localStorage.removeItem(CONFIG.STORAGE_KEYS.CURRENT_USER);
        this.showMessage('Logged out successfully', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }

    /**
     * Update UI based on authentication state
     * Shows/hides elements based on whether user is logged in
     */
    updateAuthUI() {
        const isLoggedIn = !!this.app.currentUser;

        // Update navigation based on auth state
        const authElements = document.querySelectorAll('[data-auth]');
        authElements.forEach(element => {
            const authState = element.getAttribute('data-auth');
            if ((authState === 'logged-in' && !isLoggedIn) ||
                (authState === 'logged-out' && isLoggedIn)) {
                element.style.display = 'none';
            } else {
                element.style.display = '';
            }
        });

        // Update user-specific content
        if (isLoggedIn) {
            this.updateUserSpecificContent();
        }
    }

    /**
     * Update content that is specific to the logged-in user
     */
    updateUserSpecificContent() {
        // Update user name in sidebar
        const userNames = document.querySelectorAll('.cover-img + *, .navitem .cover-img + *');
        userNames.forEach(element => {
            if (element.textContent.includes('Katusiime') || element.textContent.includes('Moreen')) {
                element.textContent = this.app.currentUser.name;
            }
        });

        // Update profile information
        this.updateProfileInformation();
    }

    /**
     * Update profile information on profile pages
     */
    updateProfileInformation() {
        if (!this.app.currentUser) return;

        const profileInputs = document.querySelectorAll('.profile-form input, .profile-form select');
        profileInputs.forEach(input => {
            const field = input.id || input.name;
            if (this.app.currentUser[field]) {
                input.value = this.app.currentUser[field];
            }
        });
    }

    /**
     * Display message to user
     * @param {string} message - The message to display
     * @param {string} type - Message type: 'success', 'error', 'warning'
     */
    showMessage(message, type = 'info') {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.innerHTML = `
            <div class="message-content">${message}</div>
            <button class="message-close">&times;</button>
        `;

        // Add styles if not already added
        if (!document.querySelector('#message-styles')) {
            const styles = document.createElement('style');
            styles.id = 'message-styles';
            styles.textContent = `
                .message {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 12px 16px;
                    border-radius: 8px;
                    color: white;
                    z-index: 1000;
                    max-width: 300px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    animation: slideIn 0.3s ease;
                }
                .message-success { background: #10b981; }
                .message-error { background: #ef4444; }
                .message-warning { background: #f59e0b; }
                .message-info { background: #3b82f6; }
                .message-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 18px;
                    cursor: pointer;
                    margin-left: 10px;
                }
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }

        // Add to page
        document.body.appendChild(messageEl);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.remove();
            }
        }, 5000);

        // Close button handler
        messageEl.querySelector('.message-close').addEventListener('click', () => {
            messageEl.remove();
        });
    }
}

// =============================================================================
// NAVIGATION MODULE
// =============================================================================

/**
 * Navigation System
 * Handles page navigation, active states, and routing
 */
class NavigationSystem {
    constructor(app) {
        this.app = app;
    }

    /**
     * Initialize navigation functionality
     */
    initNavigation() {
        this.setupActiveStates();
        this.setupMobileNavigation();
        this.handleRouting();
    }

    /**
     * Set up active navigation states
     * Highlights the current page in navigation
     */
    setupActiveStates() {
        const currentPage = this.getCurrentPage();
        const navItems = document.querySelectorAll('.navitem, .nav-actions .btn');

        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href && href.includes(currentPage)) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    /**
     * Get current page name from URL
     * @returns {string} Current page identifier
     */
    getCurrentPage() {
        const path = window.location.pathname;
        return path.split('/').pop() || 'index.html';
    }

    /**
     * Set up mobile navigation (hamburger menu)
     */
    setupMobileNavigation() {
        const menuToggle = document.querySelector('.menu-toggle');
        const navMenu = document.querySelector('.nav-menu, .sidebar');

        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                menuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu && navMenu.classList.contains('active') &&
                !e.target.closest('.nav-menu') && !e.target.closest('.menu-toggle')) {
                navMenu.classList.remove('active');
                if (menuToggle) {
                    menuToggle.textContent = '☰';
                }
            }
        });
    }

    /**
     * Handle client-side routing for single-page-app-like behavior
     */
    handleRouting() {
        // Intercept navigation clicks for smoother transitions
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && link.href.startsWith(window.location.origin)) {
                e.preventDefault();
                this.navigateTo(link.href);
            }
        });
    }

    /**
     * Navigate to a page with smooth transition
     * @param {string} url - The URL to navigate to
     */
    navigateTo(url) {
        // Add fade-out effect
        document.body.style.opacity = '0.7';
        setTimeout(() => {
            window.location.href = url;
        }, 200);
    }
}

// =============================================================================
// FORM HANDLING MODULE
// =============================================================================

/**
 * Form Handling System
 * Manages form validation, submission, and dynamic form behavior
 */
class FormHandler {
    constructor(app) {
        this.app = app;
    }

    /**
     * Initialize form functionality
     */
    initForms() {
        this.setupFormValidation();
        this.setupDynamicForms();
        this.setupFileUploads();
    }

    /**
     * Set up form validation for all forms
     */
    setupFormValidation() {
        document.addEventListener('submit', (e) => {
            const form = e.target;
            if (form.tagName === 'FORM') {
                if (!this.validateForm(form)) {
                    e.preventDefault();
                }
            }
        });

        // Real-time validation
        document.addEventListener('input', (e) => {
            if (e.target.matches('input, select, textarea')) {
                this.validateField(e.target);
            }
        });
    }

    /**
     * Validate entire form
     * @param {HTMLFormElement} form - The form to validate
     * @returns {boolean} True if form is valid
     */
    validateForm(form) {
        let isValid = true;
        const fields = form.querySelectorAll('input, select, textarea');

        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Validate individual form field
     * @param {HTMLElement} field - The form field to validate
     * @returns {boolean} True if field is valid
     */
    validateField(field) {
        // Clear previous errors
        this.clearFieldError(field);

        // Skip disabled or hidden fields
        if (field.disabled || field.type === 'hidden') return true;

        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (field.required && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Password strength validation
        if (field.type === 'password' && field.value) {
            if (field.value.length < 6) {
                isValid = false;
                errorMessage = 'Password must be at least 6 characters';
            }
        }

        // Date validation (for deadlines)
        if (field.type === 'date' || field.placeholder ? .includes('mm/dd/yyyy')) {
            if (field.value) {
                const inputDate = new Date(field.value);
                const today = new Date();
                if (inputDate < today) {
                    isValid = false;
                    errorMessage = 'Date cannot be in the past';
                }
            }
        }

        // Show error if invalid
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.showFieldSuccess(field);
        }

        return isValid;
    }

    /**
     * Show error message for a field
     * @param {HTMLElement} field - The form field
     * @param {string} message - Error message to display
     */
    showFieldError(field, message) {
        field.classList.add('error');

        let errorEl = field.parentNode.querySelector('.field-error');
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'field-error';
            field.parentNode.appendChild(errorEl);
        }
        errorEl.textContent = message;
    }

    /**
     * Clear error message for a field
     * @param {HTMLElement} field - The form field
     */
    clearFieldError(field) {
        field.classList.remove('error');
        const errorEl = field.parentNode.querySelector('.field-error');
        if (errorEl) {
            errorEl.remove();
        }
    }

    /**
     * Show success state for a field
     * @param {HTMLElement} field - The form field
     */
    showFieldSuccess(field) {
        field.classList.add('success');
    }

    /**
     * Set up dynamic form behavior (show/hide fields based on selections)
     */
    setupDynamicForms() {
        // Show/hide fields based on role selection
        document.addEventListener('change', (e) => {
            if (e.target.matches('select[name="role"], select[name="industry"]')) {
                this.handleDynamicFields(e.target);
            }
        });

        // Skills input with auto-complete
        this.setupSkillsInput();
    }

    /**
     * Handle dynamic form fields that show/hide based on user input
     * @param {HTMLElement} trigger - The element that triggered the change
     */
    handleDynamicFields(trigger) {
        // Implementation for dynamic form fields
        // This would show/hide relevant fields based on user selections
    }

    /**
     * Set up skills input with auto-complete and tagging
     */
    setupSkillsInput() {
        const skillsInputs = document.querySelectorAll('input[placeholder*="skill" i], input[placeholder*="Skill"]');

        skillsInputs.forEach(input => {
            // Create skills container
            const skillsContainer = document.createElement('div');
            skillsContainer.className = 'skills-tags';
            input.parentNode.insertBefore(skillsContainer, input);

            // Add event listener for comma or enter
            input.addEventListener('keydown', (e) => {
                if (e.key === ',' || e.key === 'Enter') {
                    e.preventDefault();
                    this.addSkillTag(input, skillsContainer);
                }
            });

            // Auto-complete functionality
            this.setupAutoComplete(input);
        });
    }

    /**
     * Add a skill tag to the skills container
     * @param {HTMLInputElement} input - The skills input element
     * @param {HTMLElement} container - The container for skill tags
     */
    addSkillTag(input, container) {
        const skill = input.value.trim();
        if (skill && !container.querySelector(`[data-skill="${skill}"]`)) {
            const tag = document.createElement('span');
            tag.className = 'pill blue skill-tag';
            tag.textContent = skill;
            tag.setAttribute('data-skill', skill);

            const removeBtn = document.createElement('button');
            removeBtn.textContent = '×';
            removeBtn.className = 'skill-remove';
            removeBtn.onclick = () => tag.remove();

            tag.appendChild(removeBtn);
            container.appendChild(tag);
            input.value = '';
        }
    }

    /**
     * Set up auto-complete for skills input
     * @param {HTMLInputElement} input - The input element
     */
    setupAutoComplete(input) {
        input.addEventListener('input', (e) => {
            const value = e.target.value.toLowerCase();
            if (value.length > 1) {
                this.showAutoCompleteSuggestions(input, value);
            } else {
                this.hideAutoCompleteSuggestions(input);
            }
        });
    }

    /**
     * Show auto-complete suggestions for skills
     * @param {HTMLInputElement} input - The input element
     * @param {string} value - Current input value
     */
    showAutoCompleteSuggestions(input, value) {
        // Filter matching skills
        const matches = CONFIG.DEFAULT_DATA.SKILLS.filter(skill =>
            skill.toLowerCase().includes(value)
        );

        // Create or update suggestions dropdown
        let dropdown = input.parentNode.querySelector('.autocomplete-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.className = 'autocomplete-dropdown';
            input.parentNode.appendChild(dropdown);
        }

        dropdown.innerHTML = matches.map(skill =>
            `<div class="suggestion" data-skill="${skill}">${skill}</div>`
        ).join('');

        // Add click handlers for suggestions
        dropdown.querySelectorAll('.suggestion').forEach(suggestion => {
            suggestion.addEventListener('click', () => {
                input.value = suggestion.getAttribute('data-skill');
                this.hideAutoCompleteSuggestions(input);

                // Trigger skill tag creation
                const skillsContainer = input.parentNode.querySelector('.skills-tags');
                if (skillsContainer) {
                    this.addSkillTag(input, skillsContainer);
                }
            });
        });
    }

    /**
     * Hide auto-complete suggestions
     * @param {HTMLInputElement} input - The input element
     */
    hideAutoCompleteSuggestions(input) {
        const dropdown = input.parentNode.querySelector('.autocomplete-dropdown');
        if (dropdown) {
            dropdown.remove();
        }
    }

    /**
     * Set up file upload functionality
     */
    setupFileUploads() {
        const fileInputs = document.querySelectorAll('input[type="file"]');

        fileInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                this.handleFileUpload(e.target);
            });
        });

        // Custom file upload button for profile pictures
        const changePhotoBtns = document.querySelectorAll('button:contains("Change Photo")');
        changePhotoBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.triggerPhotoUpload();
            });
        });
    }

    /**
     * Handle file upload
     * @param {HTMLInputElement} input - The file input element
     */
    handleFileUpload(input) {
        const file = input.files[0];
        if (file) {
            // Validate file type and size
            const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
            const maxSize = 5 * 1024 * 1024; // 5MB

            if (!validTypes.includes(file.type)) {
                this.showMessage('Please upload a valid image file (JPEG, PNG, GIF)', 'error');
                return;
            }

            if (file.size > maxSize) {
                this.showMessage('File size must be less than 5MB', 'error');
                return;
            }

            // Preview image (for profile pictures)
            if (input.accept.includes('image')) {
                this.previewImage(file, input);
            }

            this.showMessage('File uploaded successfully', 'success');
        }
    }

    /**
     * Trigger photo upload for profile pictures
     */
    triggerPhotoUpload() {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.click();

        fileInput.addEventListener('change', () => {
            this.handleFileUpload(fileInput);
        });
    }

    /**
     * Preview uploaded image
     * @param {File} file - The image file
     * @param {HTMLInputElement} input - The file input element
     */
    previewImage(file, input) {
        const reader = new FileReader();
        reader.onload = (e) => {
            // Find profile picture container
            const profilePic = document.querySelector('.cover-img');
            if (profilePic) {
                profilePic.style.backgroundImage = `url(${e.target.result})`;
                profilePic.style.backgroundSize = 'cover';
                profilePic.style.backgroundPosition = 'center';
                profilePic.textContent = ''; // Remove initials
            }
        };
        reader.readAsDataURL(file);
    }
}

// =============================================================================
// DYNAMIC CONTENT MODULE
// =============================================================================

/**
 * Dynamic Content System
 * Handles dynamic updates to page content, data loading, and real-time updates
 */
class DynamicContent {
    constructor(app) {
        this.app = app;
    }

    /**
     * Initialize dynamic content functionality
     */
    initDynamicContent() {
        this.loadDashboardData();
        this.loadGigsData();
        this.loadApplicationsData();
        this.setupRealTimeUpdates();
    }

    /**
     * Load and display dashboard data
     */
    loadDashboardData() {
        if (!document.querySelector('.dashboard, [class*="dashboard"]')) return;

        const stats = this.calculateDashboardStats();
        this.updateDashboardStats(stats);
        this.updateRecentActivity();
        this.updateNotifications();
    }

    /**
     * Calculate dashboard statistics
     * @returns {Object} Dashboard stats object
     */
    calculateDashboardStats() {
        const gigs = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.GIGS) || '[]');
        const applications = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.APPLICATIONS) || '[]');

        let activeTasks = 0;
        let pendingTasks = 0;
        let completedTasks = 0;

        if (this.app.currentUser ? .role === CONFIG.ROLES.STUDENT) {
            // Student dashboard stats
            const userApplications = applications.filter(app => app.studentId === this.app.currentUser.id);
            activeTasks = userApplications.filter(app => app.status === CONFIG.STATUS.IN_PROGRESS).length;
            pendingTasks = userApplications.filter(app => app.status === CONFIG.STATUS.PENDING).length;
            completedTasks = userApplications.filter(app => app.status === CONFIG.STATUS.COMPLETED).length;
        } else if (this.app.currentUser ? .role === CONFIG.ROLES.BUSINESS) {
            // Business dashboard stats
            const businessGigs = gigs.filter(gig => gig.businessId === this.app.currentUser.id);
            activeTasks = businessGigs.filter(gig => gig.status === 'open').length;
            pendingTasks = applications.filter(app =>
                businessGigs.some(gig => gig.id === app.gigId && app.status === CONFIG.STATUS.PENDING)
            ).length;
            completedTasks = businessGigs.filter(gig => gig.status === 'completed').length;
        }

        return { activeTasks, pendingTasks, completedTasks };
    }

    /**
     * Update dashboard statistics display
     * @param {Object} stats - Statistics object
     */
    updateDashboardStats(stats) {
        const statElements = {
            activeTasks: document.querySelector('[class*="active" i] .label:contains("Active")') ? .closest('.section'),
            pendingTasks: document.querySelector('[class*="pending" i] .label:contains("Pending")') ? .closest('.section'),
            completedTasks: document.querySelector('[class*="completed" i] .label:contains("Completed")') ? .closest('.section')
        };

        Object.keys(statElements).forEach(stat => {
            const element = statElements[stat];
            if (element) {
                const numberEl = element.querySelector('div[style*="font-size:40px"]');
                if (numberEl) {
                    numberEl.textContent = stats[stat];
                }
            }
        });
    }

    /**
     * Update recent activity table
     */
    updateRecentActivity() {
        const activityTable = document.querySelector('.table');
        if (!activityTable) return;

        // This would be populated with real data from localStorage or API
        console.log('Updating recent activity table...');
    }

    /**
     * Update notifications section
     */
    updateNotifications() {
        const notificationsSection = document.querySelector('.section:has(.section:contains("Notification"))');
        if (!notificationsSection) return;

        // Generate dynamic notifications based on user activity
        const notifications = this.generateNotifications();
        this.renderNotifications(notificationsSection, notifications);
    }

    /**
     * Generate notifications based on user activity
     * @returns {Array} Array of notification objects
     */
    generateNotifications() {
        // This would generate real notifications based on user data
        return [
            { type: 'info', title: 'Project Update', message: 'New message from Maro Edly' },
            { type: 'success', title: 'Payment Confirmation', message: 'Payment received for Content Writing' },
            { type: 'warning', title: 'Task Reminder', message: 'Task "Website Design" is due soon' }
        ];
    }

    /**
     * Render notifications in the notifications section
     * @param {HTMLElement} container - Notifications container
     * @param {Array} notifications - Array of notification objects
     */
    renderNotifications(container, notifications) {
            container.innerHTML = notifications.map(notif => `
            <div class="section notification notification-${notif.type}">
                <strong>${notif.title}</strong><br />
                <span class="subtle">${notif.message}</span>