/**
 * @file Admin panel logic for managing users and products.
 */

// =================================================================
// STATE MANAGEMENT
// =================================================================

let productsData = [];
let usersData = [];
let currentView = 'users';
let originalProductsData = [];
let originalUsersData = [];

// =================================================================
// DATA FETCHING & PERSISTENCE
// =================================================================

async function getListedItems() {
    const localProducts = localStorage.getItem("products");
    if (localProducts) {
        return JSON.parse(localProducts);
    } else {
        try {
            const response = await fetch("products.json");
            const data = await response.json();
            localStorage.setItem("products", JSON.stringify(data));
            return data;
        } catch (error) {
            console.error(`Error loading products.json: ${error}`);
            return [];
        }
    }
}

async function getUsers() {
    const localUsers = localStorage.getItem("users");
    if (localUsers) {
        return JSON.parse(localUsers);
    } else {
        try {
            const response = await fetch("../users.json");
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();

            if (!data || !Array.isArray(data.users)) {
                throw new Error('Invalid data structure in users.json');
            }

            const transformedUsers = data.users.map((user, index) => ({
                id: index + 1,
                username: user.username,
                password: user.password,
                userType: user.usertype
            }));

            localStorage.setItem("users", JSON.stringify(transformedUsers));
            return transformedUsers;
        } catch (error) {
            console.error(`Error loading or processing users.json: ${error}`);
            return [];
        }
    }
}

function saveProductsToLocalStorage() {
    localStorage.setItem("products", JSON.stringify(productsData));
}

function saveUsersToLocalStorage() {
    localStorage.setItem("users", JSON.stringify(usersData));
}

// =================================================================
// UI & UTILITY FUNCTIONS
// =================================================================

function togglePassword(index) {
    const passwordElement = document.getElementById(`password-${index}`);
    const toggleIcon = document.getElementById(`toggle-${index}`);
    const isHidden = passwordElement.dataset.hidden === 'true';

    if (isHidden) {
        passwordElement.textContent = passwordElement.dataset.real;
        passwordElement.dataset.hidden = 'false';
        toggleIcon.classList.replace('fa-eye', 'fa-eye-slash');
        toggleIcon.title = 'Hide password';
    } else {
        passwordElement.textContent = passwordElement.dataset.masked;
        passwordElement.dataset.hidden = 'true';
        toggleIcon.classList.replace('fa-eye-slash', 'fa-eye');
        toggleIcon.title = 'Show password';
    }
}

function updateSearchPlaceholder() {
    const searchInput = document.getElementById('searchInput');
    searchInput.placeholder = `Search ${currentView}...`;
}

function setActiveNav(activeId) {
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.getElementById(activeId).classList.add('active');
}

// =================================================================
// SEARCH FUNCTIONALITY
// =================================================================

function performSearch(query) {
    const searchQuery = query.toLowerCase().trim();

    if (currentView === 'users') {
        const filteredUsers = searchQuery ?
            originalUsersData.filter(user =>
                user.username.toLowerCase().includes(searchQuery) ||
                user.userType.toLowerCase().includes(searchQuery) ||
                user.id.toString().includes(searchQuery)
            ) :
            originalUsersData;
        renderUsers(filteredUsers);
    } else {
        const filteredProducts = searchQuery ?
            originalProductsData.filter(product =>
                product.title.toLowerCase().includes(searchQuery) ||
                product.category.toLowerCase().includes(searchQuery) ||
                product.description.toLowerCase().includes(searchQuery) ||
                product.price.toString().includes(searchQuery)
            ) :
            originalProductsData;
        renderProducts(filteredProducts);
    }
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    performSearch('');
}

// =================================================================
// DYNAMIC RENDERING
// =================================================================

function renderProducts(products) {
    const container = document.getElementById("listings");

    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h4 class="mb-0">Products Management</h4>
            <div class="text-muted">
                ${products.length} product(s) ${products.length !== originalProductsData.length ? `(filtered from ${originalProductsData.length})` : ''}
            </div>
        </div>
        <div class="table-container table-header p-3 mb-2">
            <div class="col-image">Image</div>
            <div class="col-title">Title</div>
            <div class="col-category">Category</div>
            <div class="col-price">Price</div>
            <div class="col-rating">Rating</div>
            <div class="col-actions">Actions</div>
        </div>
    `;

    if (products.length === 0) {
        container.insertAdjacentHTML("beforeend", `
            <div class="alert alert-info text-center" role="alert">
                <h5>No Products Found</h5>
                <p>No products match your search criteria.</p>
            </div>
        `);
        return;
    }

    products.forEach(p => {
        const originalIndex = originalProductsData.findIndex(op => op.id === p.id);
        container.insertAdjacentHTML("beforeend", `
            <div class="table-container table-row p-3 align-items-center">
                <div class="col-image"><img class="product-image" src="${p.image}" alt="${p.title}"></div>
                <div class="col-title"><p class="truncate-title" title="${p.title}">${p.title}</p></div>
                <div class="col-category"><p>${p.category}</p></div>
                <div class="col-price"><p class="fw-bold text-success">$${p.price}</p></div>
                <div class="col-rating"><p><i class="fas fa-star text-warning"></i> ${p.rating.rate} (${p.rating.count})</p></div>
                <div class="col-actions">
                    <button class="btn btn-sm btn-primary me-1" onclick="openEdit(${originalIndex})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct(${originalIndex})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `);
    });
}

function renderUsers(users) {
    const container = document.getElementById("listings");

    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h4 class="mb-0">Users Management</h4>
            <div class="d-flex align-items-center gap-3">
                <span class="text-muted">
                    ${users.length} user(s) ${users.length !== originalUsersData.length ? `(filtered from ${originalUsersData.length})` : ''}
                </span>
                <button class="btn btn-success" onclick="openAddUser()"><i class="fas fa-plus"></i> Add User</button>
            </div>
        </div>
        <div class="user-table-container table-header p-3 mb-2">
            <div class="col-username">Username</div>
            <div class="col-password">Password</div>
            <div class="col-usertype">User Type</div>
            <div class="col-actions">Actions</div>
        </div>
    `;

    if (users.length === 0) {
        container.insertAdjacentHTML("beforeend", `
            <div class="alert alert-info text-center" role="alert">
                <h5>No Users Found</h5>
                <p>No users match your search criteria.</p>
            </div>
        `);
        return;
    }

    users.forEach((user, i) => {
        const originalIndex = originalUsersData.findIndex(ou => ou.id === user.id);
        const maskedPassword = "•".repeat(user.password.length);
        container.insertAdjacentHTML("beforeend", `
            <div class="user-table-container table-row p-3 align-items-center">
                <div class="col-username">
                    <p class="fw-bold">${user.username}</p>
                    <small class="text-muted">ID: ${user.id}</small>
                </div>
                <div class="col-password">
                    <div class="password-container">
                        <span class="password-text" id="password-${i}" data-masked="${maskedPassword}" data-real="${user.password}" data-hidden="true">${maskedPassword}</span>
                        <i class="fas fa-eye password-toggle" onclick="togglePassword(${i})" id="toggle-${i}" title="Show password"></i>
                    </div>
                </div>
                <div class="col-usertype"><span class="badge badge-${user.userType}">${user.userType.toUpperCase()}</span></div>
                <div class="col-actions">
                    <button class="btn btn-sm btn-primary me-1" onclick="openUserEdit(${originalIndex})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser(${originalIndex})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `);
    });
}

// =================================================================
// CRUD OPERATIONS
// =================================================================

function openEdit(index) {
    const p = productsData[index];
    document.getElementById("editId").value = index;
    document.getElementById("editTitle").value = p.title;
    document.getElementById("editPrice").value = p.price;
    document.getElementById("editCategory").value = p.category;
    document.getElementById("editDescription").value = p.description;
    document.getElementById("editImage").value = p.image;
    document.getElementById("editRate").value = p.rating.rate;
    document.getElementById("editCount").value = p.rating.count;

    new bootstrap.Modal(document.getElementById('editModal')).show();
}

function deleteProduct(index) {
    if (confirm("Are you sure you want to delete this product?")) {
        productsData.splice(index, 1);
        originalProductsData.splice(index, 1);
        saveProductsToLocalStorage();
        performSearch(document.getElementById('searchInput').value);
    }
}

function openAddUser() {
    document.getElementById("addUserForm").reset();
    new bootstrap.Modal(document.getElementById('addUserModal')).show();
}

function openUserEdit(index) {
    const user = usersData[index];
    document.getElementById("editUserId").value = index;
    document.getElementById("editUsername").value = user.username;
    document.getElementById("editUserPassword").value = user.password;
    document.getElementById("editUserType").value = user.userType;

    new bootstrap.Modal(document.getElementById('editUserModal')).show();
}

function deleteUser(index) {
    if (confirm("Are you sure you want to delete this user?")) {
        usersData.splice(index, 1);
        originalUsersData.splice(index, 1);
        saveUsersToLocalStorage();
        performSearch(document.getElementById('searchInput').value);
    }
}

// =================================================================
// EVENT LISTENERS
// =================================================================

document.getElementById("saveEditBtn").addEventListener("click", () => {
    const index = document.getElementById("editId").value;
    productsData[index] = {
        ...productsData[index],
        title: document.getElementById("editTitle").value,
        price: parseFloat(document.getElementById("editPrice").value),
        category: document.getElementById("editCategory").value,
        description: document.getElementById("editDescription").value,
        image: document.getElementById("editImage").value,
        rating: {
            rate: parseFloat(document.getElementById("editRate").value),
            count: parseInt(document.getElementById("editCount").value)
        }
    };

    originalProductsData[index] = { ...productsData[index] };
    saveProductsToLocalStorage();
    performSearch(document.getElementById('searchInput').value);
    bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
});

document.getElementById("saveUserEditBtn").addEventListener("click", () => {
    const index = document.getElementById("editUserId").value;
    usersData[index] = {
        ...usersData[index],
        username: document.getElementById("editUsername").value,
        password: document.getElementById("editUserPassword").value,
        userType: document.getElementById("editUserType").value
    };

    originalUsersData[index] = { ...usersData[index] };
    saveUsersToLocalStorage();
    performSearch(document.getElementById('searchInput').value);
    bootstrap.Modal.getInstance(document.getElementById('editUserModal')).hide();
});

document.getElementById("saveAddUserBtn").addEventListener("click", () => {
    const username = document.getElementById("addUsername").value.trim();
    const password = document.getElementById("addUserPassword").value;
    const userType = document.getElementById("addUserType").value;

    if (!username || !password || !userType) {
        alert("Please fill in all fields.");
        return;
    }
    if (usersData.some(user => user.username.toLowerCase() === username.toLowerCase())) {
        alert("Username already exists. Please choose a different one.");
        return;
    }

    const newId = usersData.length > 0 ? Math.max(...usersData.map(u => u.id)) + 1 : 1;
    const newUser = { id: newId, username, password, userType };

    usersData.push(newUser);
    originalUsersData.push(newUser);
    saveUsersToLocalStorage();
    renderUsers(originalUsersData);
    bootstrap.Modal.getInstance(document.getElementById('addUserModal')).hide();
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    performSearch(e.target.value);
});

document.getElementById("products").addEventListener("click", async (event) => {
    event.preventDefault();
    currentView = 'products';
    setActiveNav('products');
    updateSearchPlaceholder();
    clearSearch();

    productsData = await getListedItems();
    originalProductsData = [...productsData];
    renderProducts(productsData);
});

document.getElementById("users").addEventListener("click", async (event) => {
    event.preventDefault();
    currentView = 'users';
    setActiveNav('users');
    updateSearchPlaceholder();
    clearSearch();

    usersData = await getUsers();
    originalUsersData = [...usersData];
    renderUsers(usersData);
});

// =================================================================
// INITIALIZATION
// =================================================================

window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("users").click();
});
