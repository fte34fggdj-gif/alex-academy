// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
});

// Navigation functionality
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Attendance functionality
function toggleAttendance(button) {
    const row = button.closest('tr');
    const statusSpan = row.querySelector('.status');
    const timeStamp = row.querySelector('.time-stamp');
    
    if (button.classList.contains('present')) {
        // Change to absent
        button.classList.remove('present');
        button.classList.add('absent');
        button.innerHTML = '<i class="fas fa-times"></i>';
        statusSpan.classList.remove('present');
        statusSpan.classList.add('absent');
        statusSpan.textContent = 'Absent';
        timeStamp.textContent = '--';
    } else {
        // Change to present
        button.classList.remove('absent');
        button.classList.add('present');
        button.innerHTML = '<i class="fas fa-check"></i>';
        statusSpan.classList.remove('absent');
        statusSpan.classList.add('present');
        statusSpan.textContent = 'Present';
        
        // Set current time
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        timeStamp.textContent = timeString;
    }
    
    // Update summary with animation
    updateAttendanceSummary();
    
    // Add visual feedback
    button.style.transform = 'scale(1.2)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

function updateAttendanceSummary() {
    const presentElements = document.querySelectorAll('.status.present');
    const absentElements = document.querySelectorAll('.status.absent');
    const totalElements = document.querySelectorAll('.status');
    
    const presentCount = presentElements.length;
    const absentCount = absentElements.length;
    const totalCount = totalElements.length;
    
    // Update numbers with animation
    animateNumber('present-count', presentCount);
    animateNumber('absent-count', absentCount);
    animateNumber('total-count', totalCount);
    
    // Update percentages
    const presentPercentage = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;
    const absentPercentage = totalCount > 0 ? Math.round((absentCount / totalCount) * 100) : 0;
    
    const presentCard = document.querySelector('.present-card .summary-percentage');
    const absentCard = document.querySelector('.absent-card .summary-percentage');
    const totalCard = document.querySelector('.total-card .summary-percentage');
    
    if (presentCard) presentCard.textContent = presentPercentage + '%';
    if (absentCard) absentCard.textContent = absentPercentage + '%';
    if (totalCard) totalCard.textContent = '100%';
}

function animateNumber(elementId, targetNumber) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const startNumber = parseInt(element.textContent) || 0;
    const duration = 500;
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentNumber = Math.round(startNumber + (targetNumber - startNumber) * progress);
        element.textContent = currentNumber;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

// Grade filtering
const gradeFilter = document.getElementById('grade-filter');
if (gradeFilter) {
    gradeFilter.addEventListener('change', function() {
        const selectedGrade = this.value;
        const tableRows = document.querySelectorAll('#attendance-table tbody tr');
        
        tableRows.forEach(row => {
            if (selectedGrade === '' || row.dataset.grade === selectedGrade) {
                row.style.display = '';
                row.style.animation = 'slideInUp 0.3s ease';
            } else {
                row.style.display = 'none';
            }
        });
        
        // Update summary after filtering
        setTimeout(updateAttendanceSummary, 100);
    });
}

// Student search functionality
const studentSearch = document.getElementById('student-search');
if (studentSearch) {
    studentSearch.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const tableRows = document.querySelectorAll('#attendance-table tbody tr');
        
        tableRows.forEach(row => {
            const studentName = row.querySelector('.student-name');
            const studentId = row.querySelector('.student-id');
            
            if (studentName && studentId) {
                const nameMatch = studentName.textContent.toLowerCase().includes(searchTerm);
                const idMatch = studentId.textContent.toLowerCase().includes(searchTerm);
                
                if (nameMatch || idMatch || searchTerm === '') {
                    row.style.display = '';
                    row.style.animation = 'slideInUp 0.3s ease';
                } else {
                    row.style.display = 'none';
                }
            }
        });
    });
}

// Mark all present functionality
const markAllPresentBtn = document.querySelector('.mark-all-present');
if (markAllPresentBtn) {
    markAllPresentBtn.addEventListener('click', function() {
        const absentButtons = document.querySelectorAll('.attendance-btn.absent');
        
        absentButtons.forEach((button, index) => {
            setTimeout(() => {
                toggleAttendance(button);
            }, index * 100); // Stagger the animations
        });
        
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

// Export functionality (placeholder)
const exportBtn = document.querySelector('.export-data');
if (exportBtn) {
    exportBtn.addEventListener('click', function() {
        // Placeholder for export functionality
        alert('Export functionality would be implemented here');
        
        // Visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

// Results functionality
function searchResults() {
    const studentId = document.getElementById('student-id');
    const resultsContainer = document.getElementById('results-container');
    
    if (!studentId || !resultsContainer) return;
    
    const id = studentId.value.trim();
    
    if (id === '') {
        resultsContainer.innerHTML = '<p class="no-results">Please enter a student ID</p>';
        return;
    }
    
    // Sample results data
    const sampleResults = {
        'STU001': {
            name: 'Ahmed Hassan',
            grade: 'Grade 1',
            class: 'Class A',
            subjects: [
                { name: 'Mathematics', score: 85, grade: 'B+' },
                { name: 'English', score: 92, grade: 'A-' },
                { name: 'Science', score: 78, grade: 'B' },
                { name: 'Social Studies', score: 88, grade: 'B+' }
            ],
            overall: { average: 85.75, grade: 'B+', rank: 5 }
        },
        'STU002': {
            name: 'Fatima Ali',
            grade: 'Grade 1',
            class: 'Class A',
            subjects: [
                { name: 'Mathematics', score: 95, grade: 'A' },
                { name: 'English', score: 89, grade: 'B+' },
                { name: 'Science', score: 91, grade: 'A-' },
                { name: 'Social Studies', score: 93, grade: 'A-' }
            ],
            overall: { average: 92, grade: 'A-', rank: 2 }
        }
    };
    
    const result = sampleResults[id.toUpperCase()];
    
    if (result) {
        displayResults(result);
    } else {
        resultsContainer.innerHTML = '<p class="no-results">No results found for this student ID</p>';
    }
}

function displayResults(result) {
    const resultsContainer = document.getElementById('results-container');
    
    let subjectsHTML = '';
    result.subjects.forEach((subject, index) => {
        subjectsHTML += `
            <div class="subject-card" data-aos="zoom-in" data-aos-delay="${index * 100}">
                <div class="subject-header">
                    <h4>${subject.name}</h4>
                    <span class="subject-grade grade-${subject.grade.replace('+', 'plus').replace('-', 'minus')}">${subject.grade}</span>
                </div>
                <div class="subject-score">
                    <div class="score-circle">
                        <span class="score-number">${subject.score}</span>
                        <span class="score-total">/100</span>
                    </div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: ${subject.score}%"></div>
                    </div>
                </div>
            </div>
        `;
    });
    
    resultsContainer.innerHTML = `
        <div class="results-card" data-aos="fade-up">
            <div class="student-header">
                <div class="student-avatar-large">
                    <i class="fas fa-user-graduate"></i>
                </div>
                <div class="student-info-large">
                    <h3>${result.name}</h3>
                    <p>${result.grade} - ${result.class}</p>
                    <div class="overall-stats">
                        <span class="stat-item">Average: <strong>${result.overall.average}%</strong></span>
                        <span class="stat-item">Grade: <strong>${result.overall.grade}</strong></span>
                        <span class="stat-item">Rank: <strong>#${result.overall.rank}</strong></span>
                    </div>
                </div>
            </div>
            <div class="subjects-grid">
                ${subjectsHTML}
            </div>
        </div>
    `;
    
    // Reinitialize AOS for new elements
    AOS.refresh();
}

// Students data filtering
function filterStudents() {
    const gradeFilter = document.getElementById('grade-filter');
    const searchInput = document.getElementById('student-search');
    
    if (!gradeFilter && !searchInput) return;
    
    const selectedGrade = gradeFilter ? gradeFilter.value : '';
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const tableRows = document.querySelectorAll('#students-table tbody tr');
    
    tableRows.forEach(row => {
        const grade = row.dataset.grade || '';
        const name = row.querySelector('.student-name')?.textContent.toLowerCase() || '';
        const id = row.querySelector('.student-id')?.textContent.toLowerCase() || '';
        
        const gradeMatch = selectedGrade === '' || grade === selectedGrade;
        const searchMatch = searchTerm === '' || name.includes(searchTerm) || id.includes(searchTerm);
        
        if (gradeMatch && searchMatch) {
            row.style.display = '';
            row.style.animation = 'slideInUp 0.3s ease';
        } else {
            row.style.display = 'none';
        }
    });
}

// Fee calculation
function calculateFees() {
    const gradeSelect = document.getElementById('fee-grade');
    const paymentSelect = document.getElementById('payment-method');
    const resultDiv = document.getElementById('fee-result');
    
    if (!gradeSelect || !paymentSelect || !resultDiv) return;
    
    const grade = gradeSelect.value;
    const paymentMethod = paymentSelect.value;
    
    if (!grade || !paymentMethod) {
        resultDiv.innerHTML = '<p class="fee-error">Please select both grade and payment method</p>';
        return;
    }
    
    // Sample fee structure
    const feeStructure = {
        'grade-1': { tuition: 5000, books: 500, activities: 300, transport: 800 },
        'grade-2': { tuition: 5500, books: 600, activities: 350, transport: 800 },
        'grade-3': { tuition: 6000, books: 700, activities: 400, transport: 900 },
        'grade-4': { tuition: 6500, books: 800, activities: 450, transport: 900 },
        'grade-5': { tuition: 7000, books: 900, activities: 500, transport: 1000 }
    };
    
    const fees = feeStructure[grade];
    const subtotal = fees.tuition + fees.books + fees.activities + fees.transport;
    
    let discount = 0;
    let total = subtotal;
    
    if (paymentMethod === 'annual') {
        discount = subtotal * 0.1; // 10% discount for annual payment
        total = subtotal - discount;
    } else if (paymentMethod === 'semester') {
        discount = subtotal * 0.05; // 5% discount for semester payment
        total = subtotal - discount;
    }
    
    resultDiv.innerHTML = `
        <div class="fee-breakdown" data-aos="fade-up">
            <h4>Fee Breakdown</h4>
            <div class="fee-items">
                <div class="fee-item">
                    <span>Tuition Fee</span>
                    <span>$${fees.tuition}</span>
                </div>
                <div class="fee-item">
                    <span>Books & Materials</span>
                    <span>$${fees.books}</span>
                </div>
                <div class="fee-item">
                    <span>Activities</span>
                    <span>$${fees.activities}</span>
                </div>
                <div class="fee-item">
                    <span>Transport</span>
                    <span>$${fees.transport}</span>
                </div>
                <div class="fee-item subtotal">
                    <span>Subtotal</span>
                    <span>$${subtotal}</span>
                </div>
                ${discount > 0 ? `
                <div class="fee-item discount">
                    <span>Discount (${paymentMethod === 'annual' ? '10%' : '5%'})</span>
                    <span>-$${discount}</span>
                </div>
                ` : ''}
                <div class="fee-item total">
                    <span>Total Amount</span>
                    <span>$${total}</span>
                </div>
            </div>
        </div>
    `;
    
    AOS.refresh();
}

// Floating Action Button
const fabMain = document.querySelector('.fab-main');
const fabContainer = document.querySelector('.fab-container');

if (fabMain && fabContainer) {
    let isOpen = false;
    
    fabMain.addEventListener('click', function() {
        isOpen = !isOpen;
        fabContainer.classList.toggle('active', isOpen);
        
        if (isOpen) {
            fabMain.style.transform = 'rotate(45deg)';
        } else {
            fabMain.style.transform = 'rotate(0deg)';
        }
    });
    
    // Close FAB when clicking outside
    document.addEventListener('click', function(e) {
        if (!fabContainer.contains(e.target) && isOpen) {
            isOpen = false;
            fabContainer.classList.remove('active');
            fabMain.style.transform = 'rotate(0deg)';
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Page load animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const duration = 2000;
        const start = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.round(target * progress);
            counter.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    requestAnimationFrame(updateCounter);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Initialize counter animation
document.addEventListener('DOMContentLoaded', animateCounters);

// Form validation and enhancement
function enhanceForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Add focus effects
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (this.value === '') {
                    this.parentElement.classList.remove('focused');
                }
            });
            
            // Add validation
            input.addEventListener('input', function() {
                if (this.checkValidity()) {
                    this.classList.remove('invalid');
                    this.classList.add('valid');
                } else {
                    this.classList.remove('valid');
                    this.classList.add('invalid');
                }
            });
        });
    });
}

// Initialize form enhancements
document.addEventListener('DOMContentLoaded', enhanceForms);
