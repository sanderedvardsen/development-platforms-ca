// Check if user is logged in
async function checkAuth() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    updateNavigation(user);
    return user;
}

// Update navigation based on login status
function updateNavigation(user) {
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    const createLink = document.getElementById('create-link');
    const logoutLink = document.getElementById('logout-link');

    if (user) {
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (createLink) createLink.style.display = 'inline';
        if (logoutLink) logoutLink.style.display = 'inline';
    } else {
        if (loginLink) loginLink.style.display = 'inline';
        if (registerLink) registerLink.style.display = 'inline';
        if (createLink) createLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'none';
    }
}

// Logout function
async function logout() {
    await supabaseClient.auth.signOut();
    window.location.href = 'index.html';
}

// Show error messages
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }
}

// Show success messages
function showSuccess(message) {
    const successDiv = document.getElementById('success-message');
    if (successDiv) {
        successDiv.textContent = message;
        successDiv.style.display = 'block';
    }
}
