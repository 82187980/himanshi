document.addEventListener('DOMContentLoaded', async () => {
    // Check Authentication
    let user = null;

    if (SUPABASE_URL.includes('YOUR_PROJECT_ID')) {
        // Run in Demo mode using localStorage
        const authData = localStorage.getItem('auth');
        if (!authData) {
            window.location.href = "index.html";
            return;
        }
        user = JSON.parse(authData);
    } else {
        // Run in Production mode using Supabase
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
            window.location.href = "index.html";
            return;
        }
        user = {
            email: data.session.user.email,
            name: data.session.user.user_metadata?.full_name || "Student"
        };
    }

    // Populate UI
    document.getElementById('nav-user-email').innerText = user.email;
    document.getElementById('welcome-msg').innerText = `Welcome, ${user.name || 'Student'}`;
    document.getElementById('profile-name').innerText = user.name || 'Student';

    // Logout
    document.getElementById('btn-logout').addEventListener('click', async () => {
        if (!SUPABASE_URL.includes('YOUR_PROJECT_ID')) {
            await supabase.auth.signOut();
        }
        localStorage.removeItem('auth');
        window.location.href = "index.html";
    });
});
