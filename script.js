// Global Variables
let uploadedPhoto = null;

// Photo Upload Functionality
document.getElementById('photoInput').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function (event) {
            uploadedPhoto = event.target.result;
            const photoImg = document.getElementById('photoImg');
            const photoPlaceholder = document.querySelector('.photo-placeholder');

            photoImg.src = uploadedPhoto;
            photoImg.style.display = 'block';
            photoPlaceholder.style.display = 'none';

            // Add animation
            photoImg.style.animation = 'fadeIn 0.5s ease-out';
        };
        reader.readAsDataURL(file);
    }
});

// Add Experience
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const index = container.children.length;

    const experienceHTML = `
        <div class="experience-item" data-index="${index}" style="animation: fadeIn 0.3s ease-out;">
            <div class="form-row">
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" class="exp-title" placeholder="e.g., Marketing Manager">
                </div>
                <div class="form-group">
                    <label>Company Name</label>
                    <input type="text" class="exp-company" placeholder="Company name">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="text" class="exp-start" placeholder="Jan 2020">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="text" class="exp-end" placeholder="Present">
                </div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="exp-description" rows="3" placeholder="Describe your responsibilities and achievements"></textarea>
            </div>
            <button type="button" class="btn-remove" onclick="removeExperience(${index})">Remove</button>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', experienceHTML);
}

// Remove Experience
function removeExperience(index) {
    const item = document.querySelector(`.experience-item[data-index="${index}"]`);
    if (item) {
        item.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => item.remove(), 300);
    }
}

// Add Education
function addEducation() {
    const container = document.getElementById('educationContainer');
    const index = container.children.length;

    const educationHTML = `
        <div class="education-item" data-index="${index}" style="animation: fadeIn 0.3s ease-out;">
            <div class="form-row">
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" class="edu-degree" placeholder="e.g., Bachelor of Computer Science">
                </div>
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="edu-school" placeholder="University name">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Graduation Year</label>
                    <input type="text" class="edu-year" placeholder="2020">
                </div>
                <div class="form-group">
                    <label>Grade/GPA</label>
                    <input type="text" class="edu-grade" placeholder="3.8/4.0">
                </div>
            </div>
            <button type="button" class="btn-remove" onclick="removeEducation(${index})">Remove</button>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', educationHTML);
}

// Remove Education
function removeEducation(index) {
    const item = document.querySelector(`.education-item[data-index="${index}"]`);
    if (item) {
        item.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => item.remove(), 300);
    }
}

// Collect Form Data
function collectFormData() {
    const data = {
        photo: uploadedPhoto,
        fullName: document.getElementById('fullName').value.trim(),
        jobTitle: document.getElementById('jobTitle').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        location: document.getElementById('location').value.trim(),
        linkedin: document.getElementById('linkedin').value.trim(),
        summary: document.getElementById('summary').value.trim(),
        experiences: [],
        education: [],
        skills: document.getElementById('skills').value.trim(),
        languages: document.getElementById('languages').value.trim()
    };

    // Collect experiences
    document.querySelectorAll('.experience-item').forEach(item => {
        const title = item.querySelector('.exp-title').value.trim();
        const company = item.querySelector('.exp-company').value.trim();
        const start = item.querySelector('.exp-start').value.trim();
        const end = item.querySelector('.exp-end').value.trim();
        const description = item.querySelector('.exp-description').value.trim();

        if (title || company) {
            data.experiences.push({ title, company, start, end, description });
        }
    });

    // Collect education
    document.querySelectorAll('.education-item').forEach(item => {
        const degree = item.querySelector('.edu-degree').value.trim();
        const school = item.querySelector('.edu-school').value.trim();
        const year = item.querySelector('.edu-year').value.trim();
        const grade = item.querySelector('.edu-grade').value.trim();

        if (degree || school) {
            data.education.push({ degree, school, year, grade });
        }
    });

    return data;
}

// Generate CV Preview
function generatePreview() {
    const data = collectFormData();

    if (!data.fullName || !data.jobTitle || !data.email || !data.phone) {
        alert('Please fill in the required fields (Name, Job Title, Email, Phone)');
        return;
    }

    let html = '<div class="cv-content-modern">';

    // Left Sidebar
    html += '<div class="cv-sidebar">';

    // Photo
    if (data.photo) {
        html += `<div class="cv-sidebar-photo"><img src="${data.photo}" alt="${data.fullName}"></div>`;
    }

    // Contact Section
    html += '<div class="cv-sidebar-section">';
    html += '<h3 class="cv-sidebar-title">CONTACT</h3>';
    html += '<div class="cv-sidebar-divider"></div>';
    if (data.phone) html += `<div class="cv-sidebar-item"><span class="cv-icon">📱</span> ${data.phone}</div>`;
    if (data.email) html += `<div class="cv-sidebar-item"><span class="cv-icon">✉</span> ${data.email}</div>`;
    if (data.location) html += `<div class="cv-sidebar-item"><span class="cv-icon">📍</span> ${data.location}</div>`;
    if (data.linkedin) html += `<div class="cv-sidebar-item"><span class="cv-icon">💼</span> ${data.linkedin}</div>`;
    html += '</div>';

    // Education Section
    if (data.education.length > 0) {
        html += '<div class="cv-sidebar-section">';
        html += '<h3 class="cv-sidebar-title">EDUCATION</h3>';
        html += '<div class="cv-sidebar-divider"></div>';
        data.education.forEach(edu => {
            if (edu.year) html += `<div class="cv-sidebar-year">${edu.year}</div>`;
            if (edu.school) html += `<div class="cv-sidebar-school">${edu.school}</div>`;
            if (edu.degree) html += `<div class="cv-sidebar-degree">• ${edu.degree}</div>`;
            if (edu.grade) html += `<div class="cv-sidebar-degree">• ${edu.grade}</div>`;
        });
        html += '</div>';
    }

    // Skills Section
    if (data.skills) {
        html += '<div class="cv-sidebar-section">';
        html += '<h3 class="cv-sidebar-title">SKILLS</h3>';
        html += '<div class="cv-sidebar-divider"></div>';
        data.skills.split(',').forEach(skill => {
            if (skill.trim()) {
                html += `<div class="cv-sidebar-skill">• ${skill.trim()}</div>`;
            }
        });
        html += '</div>';
    }

    // Languages Section
    if (data.languages) {
        html += '<div class="cv-sidebar-section">';
        html += '<h3 class="cv-sidebar-title">LANGUAGES</h3>';
        html += '<div class="cv-sidebar-divider"></div>';
        data.languages.split(',').forEach(lang => {
            if (lang.trim()) {
                html += `<div class="cv-sidebar-skill">• ${lang.trim()}</div>`;
            }
        });
        html += '</div>';
    }

    html += '</div>'; // End sidebar

    // Right Main Content
    html += '<div class="cv-main-content">';

    // Header with Name and Job Title
    html += '<div class="cv-main-header">';
    html += `<h1 class="cv-main-name">${data.fullName.toUpperCase()}</h1>`;
    html += `<h2 class="cv-main-job-title">${data.jobTitle.toUpperCase()}</h2>`;
    html += '<div class="cv-main-divider"></div>';
    html += '</div>';

    // Profile Section
    if (data.summary) {
        html += '<div class="cv-main-section">';
        html += '<h3 class="cv-main-section-title">PROFILE</h3>';
        html += `<p class="cv-main-text">${data.summary}</p>`;
        html += '</div>';
    }

    // Work Experience Section
    if (data.experiences.length > 0) {
        html += '<div class="cv-main-section">';
        html += '<h3 class="cv-main-section-title">WORK EXPERIENCE</h3>';
        data.experiences.forEach(exp => {
            html += '<div class="cv-main-experience">';
            html += '<div class="cv-exp-header">';
            if (exp.title || exp.company) {
                html += `<div class="cv-exp-title">▪ ${exp.title || ''} ${exp.company ? 'at ' + exp.company : ''}</div>`;
            }
            if (exp.start || exp.end) {
                html += `<div class="cv-exp-date">${exp.start || ''}${(exp.start && exp.end) ? ' - ' : ''}${exp.end || ''}</div>`;
            }
            html += '</div>';
            if (exp.company && exp.title) {
                html += `<div class="cv-exp-company">${exp.company}</div>`;
            }
            if (exp.description) {
                const descriptions = exp.description.split('\n');
                html += '<ul class="cv-exp-list">';
                descriptions.forEach(desc => {
                    if (desc.trim()) {
                        html += `<li>${desc.trim()}</li>`;
                    }
                });
                html += '</ul>';
            }
            html += '</div>';
        });
        html += '</div>';
    }

    html += '</div>'; // End main content
    html += '</div>'; // End cv-content-modern

    // Update preview
    const preview = document.getElementById('cvPreview');
    preview.innerHTML = html;

    // Scroll to preview on mobile
    if (window.innerWidth < 1200) {
        preview.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Download PDF
async function downloadPDF() {
    const data = collectFormData();

    if (!data.fullName || !data.jobTitle || !data.email || !data.phone) {
        alert('Please fill in the required fields and generate a preview first');
        return;
    }

    // Generate preview first if not already done
    const preview = document.getElementById('cvPreview');
    if (!preview.querySelector('.cv-content')) {
        generatePreview();
        // Wait a bit for rendering
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    const cvContent = preview.querySelector('.cv-content');
    if (!cvContent) {
        alert('Please generate a preview first');
        return;
    }

    try {
        // Show loading state
        const downloadBtn = document.querySelector('.btn-download');
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = '<span style="animation: pulse 1s infinite;">Generating PDF...</span>';
        downloadBtn.disabled = true;

        // Use html2canvas to capture the CV
        const canvas = await html2canvas(cvContent, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#ffffff',
            logging: false
        });

        const imgData = canvas.toDataURL('image/png');

        // Create PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        // Add first page
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        // Add additional pages if needed
        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        // Add copyright footer to last page
        const pageCount = pdf.internal.getNumberOfPages();
        pdf.setPage(pageCount);
        pdf.setFontSize(8);
        pdf.setTextColor(100, 100, 100);
        pdf.text('© 2024 Abdelrahman Mohamed - All Rights Reserved', 105, 290, { align: 'center' });

        // Download
        pdf.save(`CV_${data.fullName.replace(/\s+/g, '_')}.pdf`);

        // Restore button
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;

    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('An error occurred while generating the PDF. Please try again.');

        // Restore button
        const downloadBtn = document.querySelector('.btn-download');
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;
    }
}

// Add fadeOut animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.95); }
    }
`;
document.head.appendChild(style);

// Auto-save to localStorage (optional feature)
function autoSave() {
    const data = collectFormData();
    localStorage.setItem('cvData', JSON.stringify(data));
}

// Load saved data on page load
window.addEventListener('load', function () {
    const savedData = localStorage.getItem('cvData');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);

            // Restore basic fields
            if (data.fullName) document.getElementById('fullName').value = data.fullName;
            if (data.jobTitle) document.getElementById('jobTitle').value = data.jobTitle;
            if (data.email) document.getElementById('email').value = data.email;
            if (data.phone) document.getElementById('phone').value = data.phone;
            if (data.location) document.getElementById('location').value = data.location;
            if (data.linkedin) document.getElementById('linkedin').value = data.linkedin;
            if (data.summary) document.getElementById('summary').value = data.summary;
            if (data.skills) document.getElementById('skills').value = data.skills;
            if (data.languages) document.getElementById('languages').value = data.languages;

            // Restore photo
            if (data.photo) {
                uploadedPhoto = data.photo;
                const photoImg = document.getElementById('photoImg');
                const photoPlaceholder = document.querySelector('.photo-placeholder');
                photoImg.src = uploadedPhoto;
                photoImg.style.display = 'block';
                photoPlaceholder.style.display = 'none';
            }

            console.log('Saved data restored successfully');
        } catch (e) {
            console.error('Error loading saved data:', e);
        }
    }
});

// Auto-save every 30 seconds
setInterval(autoSave, 30000);

// Save before page unload
window.addEventListener('beforeunload', autoSave);
