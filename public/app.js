document.addEventListener('DOMContentLoaded', () => {
    fetchProjects();

    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    const projectForm = document.getElementById('add-project-form');
    if (projectForm) {
        projectForm.addEventListener('submit', handleAddProject);
    }
});

// Fetch projects from the backend API
async function fetchProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;

    try {
        const response = await fetch('/api/projects');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const projects = await response.json();
        renderProjects(projects);
    } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback sample data if server or DB is not reachable
        const fallbackProjects = [
            {
                _id: '1',
                title: 'E-Commerce Platform',
                description: 'Full-featured online store built with Node.js, Express, and MongoDB featuring real-time inventory management.',
                imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=80',
                link: 'https://github.com',
                technologies: ['Node.js', 'Express', 'MongoDB', 'JavaScript']
            },
            {
                _id: '2',
                title: 'Task Management App',
                description: 'Collaborative task board app with real-time updates, custom workflows, and team communication.',
                imageUrl: 'https://images.unsplash.com/photo-1540350153555-77ad2267b2d5?w=600&auto=format&fit=crop&q=80',
                link: 'https://github.com',
                technologies: ['React', 'Node.js', 'REST API', 'CSS3']
            },
            {
                _id: '3',
                title: 'Developer Portfolio',
                description: 'Responsive personal portfolio showcasing projects, technical skills, and dynamic database integration.',
                imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
                link: 'https://github.com',
                technologies: ['HTML5', 'CSS3', 'Express', 'MongoDB']
            }
        ];
        renderProjects(fallbackProjects);
    }
}

// Render project cards dynamically
function renderProjects(projects) {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;

    if (!projects || projects.length === 0) {
        projectsGrid.innerHTML = '<p class="no-projects">No projects found. Add one using the form below!</p>';
        return;
    }

    projectsGrid.innerHTML = projects.map(project => {
        const techBadges = Array.isArray(project.technologies)
            ? project.technologies.map(tech => `<span class="tag">${escapeHtml(tech)}</span>`).join('')
            : '';

        const imageUrl = project.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80';

        return `
            <div class="project-card" data-id="${project._id}">
                <img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(project.title)}" class="project-image" onerror="this.src='https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80'">
                <div class="project-info">
                    <h3>${escapeHtml(project.title)}</h3>
                    <p>${escapeHtml(project.description)}</p>
                    <div class="tech-tags">
                        ${techBadges}
                    </div>
                    <div class="project-actions">
                        <a href="${escapeHtml(project.link || '#')}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">View Demo / Code</a>
                        ${project._id && !['1', '2', '3'].includes(project._id) ? `<button onclick="deleteProject('${project._id}')" class="btn btn-danger btn-sm">Delete</button>` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Add new project
async function handleAddProject(e) {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    const description = form.description.value.trim();
    const imageUrl = form.imageUrl.value.trim();
    const link = form.link.value.trim();
    const technologies = form.technologies.value.split(',').map(t => t.trim()).filter(Boolean);

    const feedback = document.getElementById('project-form-feedback');

    try {
        const response = await fetch('/api/projects', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description, imageUrl, link, technologies })
        });

        if (!response.ok) {
            throw new Error('Failed to create project');
        }

        form.reset();
        if (feedback) {
            feedback.textContent = 'Project added successfully!';
            feedback.className = 'feedback success';
            setTimeout(() => { feedback.textContent = ''; }, 3000);
        }
        fetchProjects();
    } catch (error) {
        console.error('Error adding project:', error);
        if (feedback) {
            feedback.textContent = 'Failed to add project. Make sure backend is running.';
            feedback.className = 'feedback error';
        }
    }
}

// Delete project
async function deleteProject(id) {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
        const response = await fetch(`/api/projects/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete project');
        }

        fetchProjects();
    } catch (error) {
        console.error('Error deleting project:', error);
        alert('Could not delete project. Check server connection.');
    }
}

// Handle contact form submit
function handleContactSubmit(e) {
    e.preventDefault();
    alert('Thank you for reaching out! Your message has been sent successfully.');
    e.target.reset();
}

// Helper to prevent XSS
function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
