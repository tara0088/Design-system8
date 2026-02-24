/**
 * Job Notification Tracker - Main Application
 * Features: Job tracking, preferences, daily digest with localStorage persistence
 */

// ========================================
// Sample Job Data
// ========================================
const SAMPLE_JOBS = [
    {
        id: 1,
        title: "Senior Frontend Engineer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        experience: "Senior Level",
        type: "Full-time",
        postedDaysAgo: 1,
        matchScore: 95,
        applyUrl: "https://example.com/apply/1"
    },
    {
        id: 2,
        title: "Full Stack Developer",
        company: "StartupXYZ",
        location: "Remote",
        experience: "Mid Level",
        type: "Full-time",
        postedDaysAgo: 2,
        matchScore: 92,
        applyUrl: "https://example.com/apply/2"
    },
    {
        id: 3,
        title: "React Developer",
        company: "Digital Solutions",
        location: "New York, NY",
        experience: "Mid Level",
        type: "Contract",
        postedDaysAgo: 0,
        matchScore: 88,
        applyUrl: "https://example.com/apply/3"
    },
    {
        id: 4,
        title: "UI/UX Engineer",
        company: "DesignHub",
        location: "Austin, TX",
        experience: "Senior Level",
        type: "Full-time",
        postedDaysAgo: 3,
        matchScore: 87,
        applyUrl: "https://example.com/apply/4"
    },
    {
        id: 5,
        title: "JavaScript Developer",
        company: "WebWorks",
        location: "Remote",
        experience: "Entry Level",
        type: "Full-time",
        postedDaysAgo: 1,
        matchScore: 85,
        applyUrl: "https://example.com/apply/5"
    },
    {
        id: 6,
        title: "Frontend Architect",
        company: "Enterprise Systems",
        location: "Seattle, WA",
        experience: "Lead / Principal",
        type: "Full-time",
        postedDaysAgo: 5,
        matchScore: 84,
        applyUrl: "https://example.com/apply/6"
    },
    {
        id: 7,
        title: "Vue.js Developer",
        company: "Modern Apps",
        location: "Denver, CO",
        experience: "Mid Level",
        type: "Contract",
        postedDaysAgo: 2,
        matchScore: 82,
        applyUrl: "https://example.com/apply/7"
    },
    {
        id: 8,
        title: "TypeScript Engineer",
        company: "CodeBase",
        location: "Boston, MA",
        experience: "Senior Level",
        type: "Full-time",
        postedDaysAgo: 4,
        matchScore: 80,
        applyUrl: "https://example.com/apply/8"
    },
    {
        id: 9,
        title: "Web Developer",
        company: "Creative Agency",
        location: "Los Angeles, CA",
        experience: "Entry Level",
        type: "Part-time",
        postedDaysAgo: 0,
        matchScore: 78,
        applyUrl: "https://example.com/apply/9"
    },
    {
        id: 10,
        title: "Software Engineer",
        company: "Tech Giants",
        location: "San Francisco, CA",
        experience: "Senior Level",
        type: "Full-time",
        postedDaysAgo: 6,
        matchScore: 76,
        applyUrl: "https://example.com/apply/10"
    },
    {
        id: 11,
        title: "Node.js Developer",
        company: "Backend Pros",
        location: "Remote",
        experience: "Mid Level",
        type: "Full-time",
        postedDaysAgo: 3,
        matchScore: 75,
        applyUrl: "https://example.com/apply/11"
    },
    {
        id: 12,
        title: "Product Designer",
        company: "Innovation Labs",
        location: "Chicago, IL",
        experience: "Mid Level",
        type: "Full-time",
        postedDaysAgo: 7,
        matchScore: 72,
        applyUrl: "https://example.com/apply/12"
    }
];

// ========================================
// Application State
// ========================================
const AppState = {
    jobs: [],
    preferences: null,
    savedJobs: new Set(),
    currentView: '/',
    
    // Initialize state from localStorage
    init() {
        this.jobs = this.loadJobs();
        this.preferences = this.loadPreferences();
        this.savedJobs = this.loadSavedJobs();
    },
    
    // LocalStorage Keys
    KEYS: {
        JOBS: 'jobTrackerJobs',
        PREFERENCES: 'jobTrackerPreferences',
        SAVED_JOBS: 'jobTrackerSavedJobs'
    },
    
    // Load jobs from localStorage or use sample data
    loadJobs() {
        const stored = localStorage.getItem(this.KEYS.JOBS);
        if (stored) {
            return JSON.parse(stored);
        }
        // Initialize with sample data
        localStorage.setItem(this.KEYS.JOBS, JSON.stringify(SAMPLE_JOBS));
        return SAMPLE_JOBS;
    },
    
    // Load preferences
    loadPreferences() {
        const stored = localStorage.getItem(this.KEYS.PREFERENCES);
        return stored ? JSON.parse(stored) : null;
    },
    
    // Save preferences
    savePreferences(prefs) {
        this.preferences = prefs;
        localStorage.setItem(this.KEYS.PREFERENCES, JSON.stringify(prefs));
    },
    
    // Load saved jobs
    loadSavedJobs() {
        const stored = localStorage.getItem(this.KEYS.SAVED_JOBS);
        return stored ? new Set(JSON.parse(stored)) : new Set();
    },
    
    // Toggle saved job
    toggleSavedJob(jobId) {
        if (this.savedJobs.has(jobId)) {
            this.savedJobs.delete(jobId);
        } else {
            this.savedJobs.add(jobId);
        }
        localStorage.setItem(this.KEYS.SAVED_JOBS, JSON.stringify([...this.savedJobs]));
    },
    
    // Check if preferences are set
    hasPreferences() {
        return this.preferences !== null && 
               (this.preferences.title || this.preferences.location || 
                (this.preferences.experience && this.preferences.experience.length > 0));
    },
    
    // Get today's date string (YYYY-MM-DD)
    getTodayString() {
        return new Date().toISOString().split('T')[0];
    },
    
    // Get digest storage key for a date
    getDigestKey(date) {
        return `jobTrackerDigest_${date}`;
    },
    
    // Load digest for a specific date
    loadDigest(date) {
        const key = this.getDigestKey(date);
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : null;
    },
    
    // Save digest for a specific date
    saveDigest(date, digest) {
        const key = this.getDigestKey(date);
        localStorage.setItem(key, JSON.stringify(digest));
    },
    
    // Count total digests generated
    countDigests() {
        let count = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('jobTrackerDigest_')) {
                count++;
            }
        }
        return count;
    }
};

// ========================================
// Router
// ========================================
const Router = {
    routes: {
        '/': 'dashboard',
        '/jobs': 'jobs',
        '/preferences': 'preferences',
        '/digest': 'digest'
    },
    
    init() {
        // Handle hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        // Handle initial load
        this.handleRoute();
    },
    
    handleRoute() {
        const hash = window.location.hash || '#/';
        const path = hash.replace('#', '');
        const viewName = this.routes[path] || 'dashboard';
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.route === path);
        });
        
        // Render view
        AppState.currentView = path;
        ViewRenderer.render(viewName);
    },
    
    navigate(path) {
        window.location.hash = path;
    }
};

// ========================================
// View Renderer
// ========================================
const ViewRenderer = {
    render(viewName) {
        const mainContent = document.getElementById('main-content');
        const template = document.getElementById(`${viewName}-view`);
        
        if (!template) return;
        
        mainContent.innerHTML = '';
        mainContent.appendChild(template.content.cloneNode(true));
        
        // Initialize view-specific logic
        switch(viewName) {
            case 'dashboard':
                this.initDashboard();
                break;
            case 'jobs':
                this.initJobs();
                break;
            case 'preferences':
                this.initPreferences();
                break;
            case 'digest':
                this.initDigest();
                break;
        }
    },
    
    // Dashboard View
    initDashboard() {
        // Update stats
        document.getElementById('total-jobs').textContent = AppState.jobs.length;
        document.getElementById('high-matches').textContent = 
            AppState.jobs.filter(j => j.matchScore >= 85).length;
        document.getElementById('saved-jobs').textContent = AppState.savedJobs.size;
        document.getElementById('digest-count').textContent = AppState.countDigests();
        
        // Show recent high-match jobs
        const recentJobsList = document.getElementById('recent-jobs-list');
        const recentJobs = AppState.jobs
            .filter(j => j.matchScore >= 80)
            .slice(0, 3);
        
        if (recentJobs.length === 0) {
            recentJobsList.innerHTML = '<p class="empty-state">No high-match jobs yet. Set your preferences to see matches.</p>';
        } else {
            recentJobs.forEach(job => {
                recentJobsList.appendChild(this.createJobCard(job));
            });
        }
    },
    
    // Jobs View
    initJobs() {
        const jobsList = document.getElementById('jobs-list');
        let filteredJobs = [...AppState.jobs];
        
        const renderJobs = (jobs) => {
            jobsList.innerHTML = '';
            if (jobs.length === 0) {
                jobsList.innerHTML = '<p class="empty-state">No jobs found matching your criteria.</p>';
                return;
            }
            jobs.forEach(job => {
                jobsList.appendChild(this.createJobCard(job));
            });
        };
        
        // Initial render
        renderJobs(filteredJobs);
        
        // Search functionality
        const searchInput = document.getElementById('job-search');
        searchInput?.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            filteredJobs = AppState.jobs.filter(job => 
                job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                job.location.toLowerCase().includes(query)
            );
            renderJobs(filteredJobs);
        });
        
        // Filter chips
        document.querySelectorAll('.chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                
                const filter = chip.dataset.filter;
                switch(filter) {
                    case 'all':
                        filteredJobs = [...AppState.jobs];
                        break;
                    case 'high-match':
                        filteredJobs = AppState.jobs.filter(j => j.matchScore >= 85);
                        break;
                    case 'recent':
                        filteredJobs = AppState.jobs.filter(j => j.postedDaysAgo <= 2);
                        break;
                    case 'saved':
                        filteredJobs = AppState.jobs.filter(j => AppState.savedJobs.has(j.id));
                        break;
                }
                renderJobs(filteredJobs);
            });
        });
    },
    
    // Preferences View
    initPreferences() {
        const form = document.getElementById('preferences-form');
        const prefs = AppState.preferences;
        
        // Populate form with existing preferences
        if (prefs) {
            document.getElementById('pref-title').value = prefs.title || '';
            document.getElementById('pref-location').value = prefs.location || '';
            document.getElementById('pref-salary-min').value = prefs.salaryMin || '';
            document.getElementById('pref-salary-max').value = prefs.salaryMax || '';
            
            // Check experience checkboxes
            if (prefs.experience) {
                prefs.experience.forEach(exp => {
                    const checkbox = document.querySelector(`input[name="experience"][value="${exp}"]`);
                    if (checkbox) checkbox.checked = true;
                });
            }
            
            // Check job type checkboxes
            if (prefs.jobType) {
                prefs.jobType.forEach(type => {
                    const checkbox = document.querySelector(`input[name="job-type"][value="${type}"]`);
                    if (checkbox) checkbox.checked = true;
                });
            }
        }
        
        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const newPrefs = {
                title: document.getElementById('pref-title').value.trim(),
                location: document.getElementById('pref-location').value.trim(),
                experience: Array.from(document.querySelectorAll('input[name="experience"]:checked')).map(cb => cb.value),
                jobType: Array.from(document.querySelectorAll('input[name="job-type"]:checked')).map(cb => cb.value),
                salaryMin: document.getElementById('pref-salary-min').value,
                salaryMax: document.getElementById('pref-salary-max').value
            };
            
            AppState.savePreferences(newPrefs);
            alert('Preferences saved successfully!');
        });
        
        // Clear preferences
        document.getElementById('clear-preferences')?.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all preferences?')) {
                localStorage.removeItem(AppState.KEYS.PREFERENCES);
                AppState.preferences = null;
                form.reset();
            }
        });
    },
    
    // Digest View
    initDigest() {
        const noPrefsBlock = document.getElementById('no-preferences-block');
        const digestControls = document.getElementById('digest-controls');
        const digestContent = document.getElementById('digest-content');
        const noMatchesMessage = document.getElementById('no-matches-message');
        
        // Check if preferences are set
        if (!AppState.hasPreferences()) {
            noPrefsBlock.classList.remove('hidden');
            digestControls.classList.add('hidden');
            digestContent.classList.add('hidden');
            noMatchesMessage.classList.add('hidden');
            return;
        }
        
        noPrefsBlock.classList.add('hidden');
        
        // Check if digest already exists for today
        const today = AppState.getTodayString();
        const existingDigest = AppState.loadDigest(today);
        
        if (existingDigest) {
            // Show existing digest
            digestControls.classList.add('hidden');
            this.renderDigest(existingDigest);
        } else {
            // Show generate button
            digestControls.classList.remove('hidden');
            digestContent.classList.add('hidden');
            noMatchesMessage.classList.add('hidden');
            
            // Bind generate button
            document.getElementById('generate-digest-btn')?.addEventListener('click', () => {
                this.generateDigest();
            });
        }
    },
    
    // Generate Digest
    generateDigest() {
        // Sort jobs: matchScore descending, then postedDaysAgo ascending
        const sortedJobs = [...AppState.jobs].sort((a, b) => {
            if (b.matchScore !== a.matchScore) {
                return b.matchScore - a.matchScore;
            }
            return a.postedDaysAgo - b.postedDaysAgo;
        });
        
        // Take top 10
        const topJobs = sortedJobs.slice(0, 10);
        
        const today = AppState.getTodayString();
        const digest = {
            date: today,
            generatedAt: new Date().toISOString(),
            jobs: topJobs
        };
        
        // Save to localStorage
        AppState.saveDigest(today, digest);
        
        // Update UI
        document.getElementById('digest-controls').classList.add('hidden');
        this.renderDigest(digest);
    },
    
    // Render Digest Content
    renderDigest(digest) {
        const digestContent = document.getElementById('digest-content');
        const noMatchesMessage = document.getElementById('no-matches-message');
        
        if (digest.jobs.length === 0) {
            digestContent.classList.add('hidden');
            noMatchesMessage.classList.remove('hidden');
            return;
        }
        
        digestContent.classList.remove('hidden');
        noMatchesMessage.classList.add('hidden');
        
        // Set date
        const dateObj = new Date(digest.date);
        const dateStr = dateObj.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        document.getElementById('digest-date').textContent = dateStr;
        
        // Render jobs
        const jobsList = document.getElementById('digest-jobs-list');
        jobsList.innerHTML = '';
        
        digest.jobs.forEach(job => {
            const template = document.getElementById('digest-job-template');
            const item = template.content.cloneNode(true);
            
            item.querySelector('.digest-job-title').textContent = job.title;
            item.querySelector('.digest-job-company').textContent = job.company;
            item.querySelector('.digest-job-location').textContent = job.location;
            item.querySelector('.digest-job-experience').textContent = job.experience;
            item.querySelector('.digest-job-score').textContent = `${job.matchScore}%`;
            
            const applyBtn = item.querySelector('.btn-apply-sm');
            applyBtn.href = job.applyUrl;
            
            jobsList.appendChild(item);
        });
        
        // Bind action buttons
        document.getElementById('copy-digest-btn')?.addEventListener('click', () => {
            this.copyDigestToClipboard(digest);
        });
        
        document.getElementById('email-digest-btn')?.addEventListener('click', () => {
            this.createEmailDraft(digest);
        });
    },
    
    // Copy Digest to Clipboard
    copyDigestToClipboard(digest) {
        const dateObj = new Date(digest.date);
        const dateStr = dateObj.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
        });
        
        let text = `Top 10 Jobs For You — 9AM Digest\n`;
        text += `${dateStr}\n`;
        text += `="".repeat(50)\n\n`;
        
        digest.jobs.forEach((job, index) => {
            text += `${index + 1}. ${job.title}\n`;
            text += `   Company: ${job.company}\n`;
            text += `   Location: ${job.location}\n`;
            text += `   Experience: ${job.experience}\n`;
            text += `   Match Score: ${job.matchScore}%\n`;
            text += `   Apply: ${job.applyUrl}\n\n`;
        });
        
        text += `---\n`;
        text += `This digest was generated based on your preferences.`;
        
        navigator.clipboard.writeText(text).then(() => {
            alert('Digest copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy:', err);
            alert('Failed to copy to clipboard. Please try again.');
        });
    },
    
    // Create Email Draft
    createEmailDraft(digest) {
        const dateObj = new Date(digest.date);
        const dateStr = dateObj.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric'
        });
        
        let body = `Top 10 Jobs For You — 9AM Digest\n`;
        body += `${dateStr}\n\n`;
        
        digest.jobs.forEach((job, index) => {
            body += `${index + 1}. ${job.title}\n`;
            body += `   Company: ${job.company}\n`;
            body += `   Location: ${job.location}\n`;
            body += `   Experience: ${job.experience}\n`;
            body += `   Match Score: ${job.matchScore}%\n`;
            body += `   Apply: ${job.applyUrl}\n\n`;
        });
        
        body += `---\n`;
        body += `This digest was generated based on your preferences.`;
        
        const subject = encodeURIComponent('My 9AM Job Digest');
        const encodedBody = encodeURIComponent(body);
        
        window.location.href = `mailto:?subject=${subject}&body=${encodedBody}`;
    },
    
    // Create Job Card Element
    createJobCard(job) {
        const template = document.getElementById('job-card-template');
        const card = template.content.cloneNode(true);
        
        card.querySelector('.job-title').textContent = job.title;
        card.querySelector('.job-company').textContent = job.company;
        card.querySelector('.match-score').textContent = `${job.matchScore}%`;
        card.querySelector('.detail-item.location .detail-text').textContent = job.location;
        card.querySelector('.detail-item.experience .detail-text').textContent = job.experience;
        card.querySelector('.detail-item.type .detail-text').textContent = job.type;
        
        const postedText = job.postedDaysAgo === 0 ? 'Today' : 
                          job.postedDaysAgo === 1 ? 'Yesterday' : 
                          `${job.postedDaysAgo} days ago`;
        card.querySelector('.detail-item.posted .detail-text').textContent = postedText;
        
        const applyBtn = card.querySelector('.btn-apply');
        applyBtn.href = job.applyUrl;
        
        const saveBtn = card.querySelector('.btn-save');
        if (AppState.savedJobs.has(job.id)) {
            saveBtn.classList.add('saved');
        }
        saveBtn.addEventListener('click', () => {
            AppState.toggleSavedJob(job.id);
            saveBtn.classList.toggle('saved');
        });
        
        return card;
    }
};

// ========================================
// Initialize Application
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    AppState.init();
    Router.init();
});
