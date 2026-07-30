const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
let isDbConnected = false;

// Default initial sample data
let inMemoryProjects = [
    {
        _id: 'sample-1',
        title: 'Full-Stack E-Commerce App',
        description: 'Comprehensive online store built with Node.js, Express, MongoDB, and modern responsive UI.',
        imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=80',
        link: 'https://github.com',
        technologies: ['Node.js', 'Express', 'MongoDB', 'JavaScript'],
        createdAt: new Date()
    },
    {
        _id: 'sample-2',
        title: 'Dev Pulse Dashboard',
        description: 'Interactive real-time metrics dashboard for managing developer workflows and project tasks.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
        link: 'https://github.com',
        technologies: ['React', 'REST API', 'Node.js', 'CSS3'],
        createdAt: new Date()
    },
    {
        _id: 'sample-3',
        title: 'Cloud Portfolio Engine',
        description: 'Dynamic portfolio application featuring database REST APIs and sleek modern web aesthetic.',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
        link: 'https://github.com',
        technologies: ['HTML5', 'CSS3', 'Node.js', 'Express'],
        createdAt: new Date()
    }
];

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(async () => {
    isDbConnected = true;
    console.log('Connected to MongoDB successfully!');
    await seedInitialData();
})
.catch(err => {
    isDbConnected = false;
    console.log('MongoDB connection note:', err.message);
    console.log('Running backend with fallback in-memory database mode for easy testing.');
});

// Seed data if DB is empty
async function seedInitialData() {
    try {
        const Project = require('./models/Project');
        const count = await Project.countDocuments();
        if (count === 0) {
            const seedProjects = inMemoryProjects.map(({ _id, ...rest }) => rest);
            await Project.insertMany(seedProjects);
            console.log('Sample projects seeded to MongoDB database.');
        }
    } catch (err) {
        console.error('Error seeding initial data:', err.message);
    }
}

// Routes
const Project = require('./models/Project');

// Get all projects
app.get('/api/projects', async (req, res) => {
    try {
        if (isDbConnected && mongoose.connection.readyState === 1) {
            const projects = await Project.find().sort({ createdAt: -1 });
            return res.json(projects);
        }
        res.json(inMemoryProjects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new project
app.post('/api/projects', async (req, res) => {
    const { title, description, imageUrl, link, technologies } = req.body;

    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }

    try {
        if (isDbConnected && mongoose.connection.readyState === 1) {
            const project = new Project({
                title,
                description,
                imageUrl: imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
                link: link || '#',
                technologies: technologies || ['JavaScript']
            });
            const newProject = await project.save();
            return res.status(201).json(newProject);
        }

        // In-memory fallback create
        const newInMemoryProject = {
            _id: `mem-${Date.now()}`,
            title,
            description,
            imageUrl: imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
            link: link || '#',
            technologies: technologies || ['JavaScript'],
            createdAt: new Date()
        };
        inMemoryProjects.unshift(newInMemoryProject);
        res.status(201).json(newInMemoryProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete a project
app.delete('/api/projects/:id', async (req, res) => {
    const { id } = req.params;
    try {
        if (isDbConnected && mongoose.connection.readyState === 1) {
            await Project.findByIdAndDelete(id);
            return res.json({ message: 'Project deleted' });
        }

        inMemoryProjects = inMemoryProjects.filter(p => p._id !== id);
        res.json({ message: 'Project deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Fallback to index.html for frontend single page application routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Open http://localhost:${PORT} in your browser`);
});
