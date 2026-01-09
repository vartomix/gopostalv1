// Fichier JavaScript commun pour toutes les pages admin

// Vérifier l'authentification sur toutes les pages
function checkAuth() {
    if (sessionStorage.getItem('isAdminLoggedIn') !== 'true') {
        window.location.href = 'login.html';
    }
}

// Fonction de déconnexion globale
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        sessionStorage.removeItem('isAdminLoggedIn');
        sessionStorage.removeItem('adminEmail');
        window.location.href = 'login.html';
    }
}

// Formater une date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    return date.toLocaleDateString('fr-FR', options);
}

// Formater une heure
function formatTime(dateString) {
    const date = new Date(dateString);
    const options = { hour: '2-digit', minute: '2-digit' };
    return date.toLocaleTimeString('fr-FR', options);
}

// Générer un ID unique
function generateId(prefix) {
    return prefix + Date.now() + Math.random().toString(36).substr(2, 9);
}

// Notification toast simple
function showNotification(message, type = 'success') {
    const colors = {
        success: '#4caf50',
        error: '#e74c3c',
        warning: '#ff9800',
        info: '#2196f3'
    };

    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Styles d'animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Afficher l'email admin dans le topbar
document.addEventListener('DOMContentLoaded', function() {
    const adminEmail = sessionStorage.getItem('adminEmail');
    const userNameElement = document.getElementById('adminUserName');
    
    if (adminEmail && userNameElement) {
        userNameElement.textContent = adminEmail;
    }
});