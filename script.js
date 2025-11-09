// Theme management
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
}

// Patient data management
let patients = JSON.parse(localStorage.getItem('patients')) || [];
let editingIndex = -1;

const form = document.getElementById('patientForm');
const tableContainer = document.getElementById('tableContainer');
const searchInput = document.getElementById('searchInput');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const patient = {
        id: document.getElementById('patientId').value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        dob: document.getElementById('dob').value,
        gender: document.getElementById('gender').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        bloodGroup: document.getElementById('bloodGroup').value,
        address: document.getElementById('address').value,
        medicalHistory: document.getElementById('medicalHistory').value,
        dateAdded: new Date().toISOString()
    };

    if (editingIndex === -1) {
        patients.push(patient);
    } else {
        patients[editingIndex] = patient;
        editingIndex = -1;
        formTitle.textContent = 'Add New Patient';
        submitBtn.textContent = 'Add Patient';
        cancelBtn.style.display = 'none';
    }

    localStorage.setItem('patients', JSON.stringify(patients));
    form.reset();
    renderTable();
});

// Cancel editing
cancelBtn.addEventListener('click', () => {
    editingIndex = -1;
    form.reset();
    formTitle.textContent = 'Add New Patient';
    submitBtn.textContent = 'Add Patient';
    cancelBtn.style.display = 'none';
});

// Search functionality
searchInput.addEventListener('input', () => {
    renderTable(searchInput.value.toLowerCase());
});

// Edit patient
function editPatient(index) {
    const patient = patients[index];
    editingIndex = index;

    document.getElementById('patientId').value = patient.id;
    document.getElementById('firstName').value = patient.firstName;
    document.getElementById('lastName').value = patient.lastName;
    document.getElementById('dob').value = patient.dob;
    document.getElementById('gender').value = patient.gender;
    document.getElementById('phone').value = patient.phone;
    document.getElementById('email').value = patient.email;
    document.getElementById('bloodGroup').value = patient.bloodGroup;
    document.getElementById('address').value = patient.address;
    document.getElementById('medicalHistory').value = patient.medicalHistory;

    formTitle.textContent = 'Edit Patient';
    submitBtn.textContent = 'Update Patient';
    cancelBtn.style.display = 'inline-block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delete patient
function deletePatient(index) {
    if (confirm('Are you sure you want to delete this patient record?')) {
        patients.splice(index, 1);
        localStorage.setItem('patients', JSON.stringify(patients));
        renderTable();
    }
}

// Render table
function renderTable(searchTerm = '') {
    const filteredPatients = patients.filter(patient => {
        const searchString = `${patient.firstName} ${patient.lastName} ${patient.id} ${patient.phone}`.toLowerCase();
        return searchString.includes(searchTerm);
    });

    if (filteredPatients.length === 0) {
        tableContainer.innerHTML = `
            <div class="empty-state">
                <p>${searchTerm ? '🔍 No patients found matching your search.' : '📋 No patient records found. Add a patient to get started.'}</p>
            </div>
        `;
        return;
    }

    const table = `
        <table class="patients-table">
            <thead>
                <tr>
                    <th>Patient ID</th>
                    <th>Name</th>
                    <th>DOB</th>
                    <th>Gender</th>
                    <th>Phone</th>
                    <th>Blood Group</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${filteredPatients.map((patient, index) => `
                    <tr>
                        <td>${patient.id}</td>
                        <td>${patient.firstName} ${patient.lastName}</td>
                        <td>${new Date(patient.dob).toLocaleDateString()}</td>
                        <td>${patient.gender}</td>
                        <td>${patient.phone}</td>
                        <td>${patient.bloodGroup}</td>
                        <td>
                            <button class="action-btn btn-edit" onclick="editPatient(${patients.indexOf(patient)})">Edit</button>
                            <button class="action-btn btn-delete" onclick="deletePatient(${patients.indexOf(patient)})">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    tableContainer.innerHTML = table;
}

// Initial render
renderTable();
