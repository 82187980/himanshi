document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const btn = document.getElementById('login-btn');
            
            btn.innerText = "Signing in...";
            btn.disabled = true;

            // FAKE LOGIN IF SUPABASE NOT CONFIGURED YET
            if(SUPABASE_URL.includes('YOUR_PROJECT_ID')) {
                setTimeout(() => {
                    alert("Running in Demo Mode: Redirecting to dashboard...");
                    localStorage.setItem('auth', JSON.stringify({ email }));
                    window.location.href = "dashboard.html";
                }, 1000);
                return;
            }

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                alert("Login Failed: " + error.message);
                btn.innerText = "Sign In";
                btn.disabled = false;
            } else {
                window.location.href = "dashboard.html";
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            const name = document.getElementById('reg-name').value;
            const btn = document.getElementById('register-btn');
            
            btn.innerText = "Registering...";
            btn.disabled = true;

            // FAKE REGISTER IF SUPABASE NOT CONFIGURED YET
            if(SUPABASE_URL.includes('YOUR_PROJECT_ID')) {
                setTimeout(() => {
                    alert("Running in Demo Mode: Registration successful...");
                    localStorage.setItem('auth', JSON.stringify({ email, name }));
                    window.location.href = "dashboard.html";
                }, 1000);
                return;
            }

            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: { full_name: name, role: 'user' }
                }
            });

            if (error) {
                alert("Registration Failed: " + error.message);
                btn.innerText = "Create Account";
                btn.disabled = false;
            } else {
                alert("Registration successful! Check your email to verify your account.");
                toggleCards(true); // switch to login form
                btn.innerText = "Create Account";
                btn.disabled = false;
            }
        });
    }
});
