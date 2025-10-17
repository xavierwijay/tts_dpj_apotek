// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Global State
let currentPage = 1;
let itemsPerPage = 10;
let currentSearch = '';
let employees = [];
let totalPages = 0;
let totalEmployees = 0;
let isEditing = false;
let editingEmployeeId = null;

// DOM Elements
const elements = {
    // Table and data
    employeesTableBody: document.getElementById('employeesTableBody'),
    loadingIndicator: document.getElementById('loadingIndicator'),
    noDataMessage: document.getElementById('noDataMessage'),
    
    // Search and controls
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    addEmployeeBtn: document.getElementById('addEmployeeBtn'),
    refreshBtn: document.getElementById('refreshBtn'),
    
    // Pagination
    paginationInfo: document.getElementById('paginationInfo'),
    prevPageBtn: document.getElementById('prevPageBtn'),
    nextPageBtn: document.getElementById('nextPageBtn'),
    pageNumbers: document.getElementById('pageNumbers'),
    
    // Modal elements
    employeeModal: document.getElementById('employeeModal'),
    modalTitle: document.getElementById('modalTitle'),
    employeeForm: document.getElementById('employeeForm'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    cancelBtn: document.getElementById('cancelBtn'),
    submitBtn: document.getElementById('submitBtn'),
    
    // Confirmation modal
    confirmModal: document.getElementById('confirmModal'),
    confirmMessage: document.getElementById('confirmMessage'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmDeleteBtn: document.getElementById('confirmDeleteBtn'),
    
    // Notification
    notification: document.getElementById('notification'),
    notificationIcon: document.getElementById('notificationIcon'),
    notificationMessage: document.getElementById('notificationMessage')
};

// API Functions
class EmployeeAPI {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || `HTTP error! status: ${response.status}`);
            }
            
            return data;
        } catch (error) {
            console.error('API Request Error:', error);
            throw error;
        }
    }

    static async getEmployees(page = 1, perPage = 10, search = '') {
        const params = new URLSearchParams({
            page: page.toString(),
            per_page: perPage.toString()
        });
        
        if (search) {
            params.append('search', search);
        }
        
        return await this.request(`/employees?${params}`);
    }

    static async getEmployee(id) {
        return await this.request(`/employees/${id}`);
    }

    static async createEmployee(employeeData) {
        return await this.request('/employees', {
            method: 'POST',
            body: JSON.stringify(employeeData)
        });
    }

    static async updateEmployee(id, employeeData) {
        return await this.request(`/employees/${id}`, {
            method: 'PUT',
            body: JSON.stringify(employeeData)
        });
    }

    static async deleteEmployee(id) {
        return await this.request(`/employees/${id}`, {
            method: 'DELETE'
        });
    }

    static async healthCheck() {
        return await this.request('/health');
    }
}

// Utility Functions
class Utils {
    static formatCurrency(amount) {
        if (!amount) return '-';
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    }

    static formatDate(dateString) {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    static formatDateTime(dateString) {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleString('id-ID', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    static showLoading(show = true) {
        elements.loadingIndicator.style.display = show ? 'block' : 'none';
        elements.employeesTableBody.style.opacity = show ? '0.5' : '1';
    }

    static showNotification(message, type = 'info') {
        const iconClasses = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        elements.notification.className = `notification ${type}`;
        elements.notificationIcon.className = iconClasses[type] || iconClasses.info;
        elements.notificationMessage.textContent = message;
        
        elements.notification.style.display = 'block';
        
        setTimeout(() => {
            elements.notification.style.display = 'none';
        }, 4000);
    }

    static validateForm(formData) {
        const errors = [];
        
        if (!formData.first_name?.trim()) {
            errors.push('Nama depan harus diisi');
        }
        
        if (!formData.last_name?.trim()) {
            errors.push('Nama belakang harus diisi');
        }
        
        if (!formData.email?.trim()) {
            errors.push('Email harus diisi');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.push('Format email tidak valid');
        }
        
        if (!formData.position?.trim()) {
            errors.push('Posisi harus diisi');
        }
        
        if (formData.salary && (isNaN(formData.salary) || formData.salary < 0)) {
            errors.push('Gaji harus berupa angka positif');
        }
        
        return errors;
    }
}

// Employee Management Functions
class EmployeeManager {
    static async loadEmployees() {
        try {
            Utils.showLoading(true);
            
            const response = await EmployeeAPI.getEmployees(currentPage, itemsPerPage, currentSearch);
            
            if (response.success) {
                const data = response.data;
                employees = data.employees || [];
                currentPage = data.current_page || 1;
                totalPages = data.pages || 1;
                totalEmployees = data.total || 0;
                
                this.renderEmployeeTable();
                this.renderPagination();
                
                if (employees.length === 0) {
                    elements.noDataMessage.style.display = 'block';
                } else {
                    elements.noDataMessage.style.display = 'none';
                }
            } else {
                throw new Error(response.message || 'Gagal memuat data karyawan');
            }
        } catch (error) {
            console.error('Error loading employees:', error);
            Utils.showNotification('Gagal memuat data karyawan: ' + error.message, 'error');
            elements.noDataMessage.style.display = 'block';
        } finally {
            Utils.showLoading(false);
        }
    }

    static renderEmployeeTable() {
        const tbody = elements.employeesTableBody;
        tbody.innerHTML = '';

        employees.forEach(employee => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${employee.id}</td>
                <td>${employee.first_name} ${employee.last_name}</td>
                <td>${employee.email}</td>
                <td>${employee.phone || '-'}</td>
                <td>${employee.position}</td>
                <td>${employee.department || '-'}</td>
                <td>${Utils.formatCurrency(employee.salary)}</td>
                <td>${Utils.formatDate(employee.hire_date)}</td>
                <td>
                    <span class="status-badge ${employee.is_active ? 'status-active' : 'status-inactive'}">
                        ${employee.is_active ? 'Aktif' : 'Tidak Aktif'}
                    </span>
                </td>
                <td class="action-buttons-cell">
                    <button class="btn btn-primary btn-small" onclick="EmployeeManager.editEmployee(${employee.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-danger btn-small" onclick="EmployeeManager.confirmDeleteEmployee(${employee.id}, '${employee.first_name} ${employee.last_name}')">
                        <i class="fas fa-trash"></i> Hapus
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    static renderPagination() {
        // Update pagination info
        const startItem = (currentPage - 1) * itemsPerPage + 1;
        const endItem = Math.min(currentPage * itemsPerPage, totalEmployees);
        elements.paginationInfo.textContent = `Menampilkan ${startItem}-${endItem} dari ${totalEmployees} karyawan`;

        // Update pagination controls
        elements.prevPageBtn.disabled = currentPage <= 1;
        elements.nextPageBtn.disabled = currentPage >= totalPages;

        // Generate page numbers
        elements.pageNumbers.innerHTML = '';
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.onclick = () => this.goToPage(i);
            elements.pageNumbers.appendChild(pageBtn);
        }
    }

    static async goToPage(page) {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            currentPage = page;
            await this.loadEmployees();
        }
    }

    static async searchEmployees() {
        currentSearch = elements.searchInput.value.trim();
        currentPage = 1;
        await this.loadEmployees();
    }

    static async clearSearch() {
        elements.searchInput.value = '';
        currentSearch = '';
        currentPage = 1;
        await this.loadEmployees();
    }

    static openAddEmployeeModal() {
        isEditing = false;
        editingEmployeeId = null;
        elements.modalTitle.textContent = 'Tambah Karyawan';
        elements.submitBtn.innerHTML = '<i class="fas fa-plus"></i> Tambah';
        elements.employeeForm.reset();
        
        // Set default hire date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('hireDate').value = today;
        
        elements.employeeModal.style.display = 'block';
    }

    static async editEmployee(id) {
        try {
            isEditing = true;
            editingEmployeeId = id;
            elements.modalTitle.textContent = 'Edit Karyawan';
            elements.submitBtn.innerHTML = '<i class="fas fa-save"></i> Update';

            Utils.showLoading(true);
            const response = await EmployeeAPI.getEmployee(id);
            
            if (response.success) {
                const employee = response.data;
                
                // Populate form fields
                document.getElementById('firstName').value = employee.first_name || '';
                document.getElementById('lastName').value = employee.last_name || '';
                document.getElementById('email').value = employee.email || '';
                document.getElementById('phone').value = employee.phone || '';
                document.getElementById('position').value = employee.position || '';
                document.getElementById('department').value = employee.department || '';
                document.getElementById('salary').value = employee.salary || '';
                document.getElementById('hireDate').value = employee.hire_date || '';
                
                elements.employeeModal.style.display = 'block';
            } else {
                throw new Error(response.message || 'Gagal memuat data karyawan');
            }
        } catch (error) {
            console.error('Error loading employee:', error);
            Utils.showNotification('Gagal memuat data karyawan: ' + error.message, 'error');
        } finally {
            Utils.showLoading(false);
        }
    }

    static confirmDeleteEmployee(id, name) {
        editingEmployeeId = id;
        elements.confirmMessage.textContent = `Apakah Anda yakin ingin menghapus karyawan "${name}"?`;
        elements.confirmModal.style.display = 'block';
    }

    static async deleteEmployee() {
        try {
            Utils.showLoading(true);
            const response = await EmployeeAPI.deleteEmployee(editingEmployeeId);
            
            if (response.success) {
                Utils.showNotification('Karyawan berhasil dihapus', 'success');
                await this.loadEmployees();
                this.closeConfirmModal();
            } else {
                throw new Error(response.message || 'Gagal menghapus karyawan');
            }
        } catch (error) {
            console.error('Error deleting employee:', error);
            Utils.showNotification('Gagal menghapus karyawan: ' + error.message, 'error');
        } finally {
            Utils.showLoading(false);
        }
    }

    static async saveEmployee(event) {
        event.preventDefault();
        
        const formData = new FormData(elements.employeeForm);
        const employeeData = {};
        
        for (let [key, value] of formData.entries()) {
            if (value.trim() !== '') {
                if (key === 'salary') {
                    employeeData[key] = parseFloat(value);
                } else {
                    employeeData[key] = value.trim();
                }
            }
        }

        // Validate form data
        const errors = Utils.validateForm(employeeData);
        if (errors.length > 0) {
            Utils.showNotification('Error: ' + errors.join(', '), 'error');
            return;
        }

        try {
            Utils.showLoading(true);
            let response;
            
            if (isEditing) {
                response = await EmployeeAPI.updateEmployee(editingEmployeeId, employeeData);
            } else {
                response = await EmployeeAPI.createEmployee(employeeData);
            }
            
            if (response.success) {
                const action = isEditing ? 'diupdate' : 'ditambahkan';
                Utils.showNotification(`Karyawan berhasil ${action}`, 'success');
                await this.loadEmployees();
                this.closeModal();
            } else {
                throw new Error(response.message || 'Gagal menyimpan data karyawan');
            }
        } catch (error) {
            console.error('Error saving employee:', error);
            Utils.showNotification('Gagal menyimpan data: ' + error.message, 'error');
        } finally {
            Utils.showLoading(false);
        }
    }

    static closeModal() {
        elements.employeeModal.style.display = 'none';
        elements.employeeForm.reset();
        isEditing = false;
        editingEmployeeId = null;
    }

    static closeConfirmModal() {
        elements.confirmModal.style.display = 'none';
        editingEmployeeId = null;
    }
}

// Event Listeners
function initializeEventListeners() {
    // Search functionality
    elements.searchBtn.addEventListener('click', () => EmployeeManager.searchEmployees());
    elements.clearSearchBtn.addEventListener('click', () => EmployeeManager.clearSearch());
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            EmployeeManager.searchEmployees();
        }
    });

    // Action buttons
    elements.addEmployeeBtn.addEventListener('click', () => EmployeeManager.openAddEmployeeModal());
    elements.refreshBtn.addEventListener('click', () => EmployeeManager.loadEmployees());

    // Pagination
    elements.prevPageBtn.addEventListener('click', () => EmployeeManager.goToPage(currentPage - 1));
    elements.nextPageBtn.addEventListener('click', () => EmployeeManager.goToPage(currentPage + 1));

    // Modal controls
    elements.closeModalBtn.addEventListener('click', () => EmployeeManager.closeModal());
    elements.cancelBtn.addEventListener('click', () => EmployeeManager.closeModal());
    elements.employeeForm.addEventListener('submit', (e) => EmployeeManager.saveEmployee(e));

    // Confirmation modal
    elements.confirmCancelBtn.addEventListener('click', () => EmployeeManager.closeConfirmModal());
    elements.confirmDeleteBtn.addEventListener('click', () => EmployeeManager.deleteEmployee());

    // Close modals when clicking outside
    elements.employeeModal.addEventListener('click', (e) => {
        if (e.target === elements.employeeModal) {
            EmployeeManager.closeModal();
        }
    });

    elements.confirmModal.addEventListener('click', (e) => {
        if (e.target === elements.confirmModal) {
            EmployeeManager.closeConfirmModal();
        }
    });

    // Close notification when clicked
    elements.notification.addEventListener('click', () => {
        elements.notification.style.display = 'none';
    });
}

// Initialize Application
async function initializeApp() {
    try {
        // Check API health
        await EmployeeAPI.healthCheck();
        Utils.showNotification('Terhubung ke API dengan sukses', 'success');
        
        // Initialize event listeners
        initializeEventListeners();
        
        // Load initial data
        await EmployeeManager.loadEmployees();
        
    } catch (error) {
        console.error('Failed to initialize app:', error);
        Utils.showNotification('Gagal terhubung ke API. Pastikan server backend berjalan.', 'error');
    }
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);