document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const loginForm = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const loginBtn = document.getElementById('loginBtn');
  const loginSpinner = document.getElementById('loginSpinner');
  const portalCard = document.getElementById('portalCard');
  
  // Alerts
  const errorMessage = document.getElementById('errorMessage');
  const successMessage = document.getElementById('successMessage');
  
  // Local validation fields
  const usernameValidationMsg = document.getElementById('usernameValidationMsg');
  const passwordValidationMsg = document.getElementById('passwordValidationMsg');
  
  // Password Visibility Toggle
  const passwordToggleBtn = document.getElementById('passwordToggleBtn');
  const eyeIcon = passwordToggleBtn.querySelector('.eye-icon');

  // Database Monitor Elements
  const dbMonitorHeader = document.getElementById('dbMonitorHeader');
  const dbMonitorBody = document.getElementById('dbMonitorBody');
  const dbTableBody = document.getElementById('dbTableBody');
  const refreshDbBtn = document.getElementById('refreshDbBtn');

  // Load Database Records
  async function fetchDbRecords() {
    const refreshIcon = refreshDbBtn.querySelector('.refresh-icon');
    refreshIcon.classList.add('refreshing');
    
    try {
      const response = await fetch('/api/users');
      if (!response.ok) throw new Error('Failed to retrieve database logs');
      const users = await response.json();
      
      dbTableBody.innerHTML = '';
      
      if (users.length === 0) {
        dbTableBody.innerHTML = `
          <tr>
            <td colspan="4" class="no-records">No users stored yet. Enter valid credentials to register.</td>
          </tr>
        `;
      } else {
        users.forEach(user => {
          const tr = document.createElement('tr');
          
          const tdId = document.createElement('td');
          tdId.textContent = user.id;
          
          const tdUser = document.createElement('td');
          tdUser.textContent = user.username;
          
          const tdPass = document.createElement('td');
          tdPass.textContent = user.password;
          
          const tdCreated = document.createElement('td');
          tdCreated.textContent = user.created_at;
          
          tr.appendChild(tdId);
          tr.appendChild(tdUser);
          tr.appendChild(tdPass);
          tr.appendChild(tdCreated);
          
          dbTableBody.appendChild(tr);
        });
      }
    } catch (err) {
      console.error(err);
      dbTableBody.innerHTML = `
        <tr>
          <td colspan="4" class="no-records" style="color: var(--error);">Error loading records from SQLite db.</td>
        </tr>
      `;
    } finally {
      // Small timeout to show spin transition
      setTimeout(() => {
        refreshIcon.classList.remove('refreshing');
      }, 500);
    }
  }

  // Toggle database drawer open/closed
  dbMonitorHeader.addEventListener('click', (e) => {
    // Prevent toggling if user clicked the refresh button directly
    if (e.target.closest('#refreshDbBtn')) return;
    
    const isOpen = dbMonitorBody.classList.contains('open');
    if (isOpen) {
      dbMonitorBody.classList.remove('open');
      dbMonitorHeader.classList.remove('open');
    } else {
      dbMonitorBody.classList.add('open');
      dbMonitorHeader.classList.add('open');
      fetchDbRecords();
    }
  });

  // Manual database refresh button click listener
  refreshDbBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Stop header click from closing the drawer
    fetchDbRecords();
  });

  // Password Visibility Toggle Listener
  passwordToggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.getAttribute('type') === 'password';
    if (isPassword) {
      passwordInput.setAttribute('type', 'text');
      // Update eye icon state visually by updating svg path/color or inline state
      passwordToggleBtn.style.color = 'var(--accent)';
      // Change eye icon paths to visual "eye open"
      eyeIcon.innerHTML = '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/>' +
                          '<path d="M2 2l20 20" stroke="var(--accent)" stroke-width="2" fill="none"/>'; // Slanted strike-through lines removed
      eyeIcon.innerHTML = `
        <path d="M12 6.5c2.76 0 5 2.24 5 5 0 .35-.04.69-.11 1.02l2.6 2.6c1.3-1.02 2.31-2.4 2.91-4.02-1.73-4.39-6-7.5-11-7.5-1.42 0-2.78.25-4.04.71l2.62 2.62c.49-.28 1.06-.43 1.62-.43zM2.71 3.16a.996.996 0 0 0 0 1.41l1.97 1.97C3.06 7.91 1.76 9.77 1 11.8c1.73 4.39 6 7.5 11 7.5 1.55 0 3.02-.3 4.38-.85l2.27 2.27c.39.39 1.02.39 1.41 0a.996.996 0 0 0 0-1.41L4.12 3.16a.996.996 0 0 0-1.41 0zM12 16.5c-2.76 0-5-2.24-5-5 0-.77.18-1.5.49-2.14l1.57 1.57c-.03.18-.06.37-.06.57 0 1.66 1.34 3 3 3 .2 0 .39-.03.57-.06l1.57 1.57c-.64.31-1.37.49-2.14.49zm2.46-3.88l-2.08-2.08c.18-.11.41-.17.62-.17 1.1 0 2 1 2 2 0 .21-.06.44-.17.62z" fill="currentColor"/>
      `;
    } else {
      passwordInput.setAttribute('type', 'password');
      passwordToggleBtn.style.color = 'var(--text-muted)';
      eyeIcon.innerHTML = `
        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/>
      `;
    }
  });

  // Client-side validations
  function validateUsername() {
    const val = usernameInput.value.trim();
    if (!val) {
      usernameValidationMsg.textContent = 'Username is required';
      usernameValidationMsg.classList.add('visible');
      usernameInput.style.borderColor = 'var(--error)';
      return false;
    }
    usernameValidationMsg.classList.remove('visible');
    usernameInput.style.borderColor = '';
    return true;
  }

  function validatePassword() {
    const val = passwordInput.value;
    if (!val) {
      passwordValidationMsg.textContent = 'Password is required';
      passwordValidationMsg.classList.add('visible');
      passwordInput.style.borderColor = 'var(--error)';
      return false;
    }
    passwordValidationMsg.classList.remove('visible');
    passwordInput.style.borderColor = '';
    return true;
  }

  // Clear validation styling when typing
  usernameInput.addEventListener('input', () => {
    if (usernameInput.value.trim()) {
      usernameValidationMsg.classList.remove('visible');
      usernameInput.style.borderColor = '';
    }
  });

  passwordInput.addEventListener('input', () => {
    if (passwordInput.value) {
      passwordValidationMsg.classList.remove('visible');
      passwordInput.style.borderColor = '';
    }
  });

  // Form Submission
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Perform local validation check
    const isUserValid = validateUsername();
    const isPassValid = validatePassword();
    
    if (!isUserValid || !isPassValid) {
      // Trigger card shake for visual attention on client-side errors
      portalCard.classList.remove('shake');
      void portalCard.offsetWidth; // Trigger reflow to restart animation
      portalCard.classList.add('shake');
      return;
    }

    // Hide old alerts
    successMessage.classList.add('hidden');
    errorMessage.classList.add('hidden');
    
    // Set loading state
    loginBtn.disabled = true;
    loginSpinner.classList.remove('hidden');
    const submitText = loginBtn.querySelector('.btn-text');
    submitText.style.opacity = '0.3';
    submitText.textContent = 'Verifying...';

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: usernameInput.value.trim(),
          password: passwordInput.value
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Success State
        successMessage.querySelector('.alert-text').textContent = result.message || 'Login Successful';
        successMessage.classList.remove('hidden');
        
        // Reset form
        loginForm.reset();
        
        // If DB monitor is open, or even if closed, update database view
        if (dbMonitorBody.classList.contains('open')) {
          fetchDbRecords();
        } else {
          // Open it automatically for premium feedback
          dbMonitorBody.classList.add('open');
          dbMonitorHeader.classList.add('open');
          fetchDbRecords();
        }
      } else {
        // Error State
        errorMessage.querySelector('.alert-text').textContent = result.message || 'Wrong password. Try again.';
        errorMessage.classList.remove('hidden');
        
        // Shake animation
        portalCard.classList.remove('shake');
        void portalCard.offsetWidth; // Reflow
        portalCard.classList.add('shake');
      }
    } catch (err) {
      console.error(err);
      errorMessage.querySelector('.alert-text').textContent = 'Network or Server Error. Please try again.';
      errorMessage.classList.remove('hidden');
      
      portalCard.classList.remove('shake');
      void portalCard.offsetWidth;
      portalCard.classList.add('shake');
    } finally {
      // Remove loading state
      loginBtn.disabled = false;
      loginSpinner.classList.add('hidden');
      submitText.style.opacity = '1';
      submitText.textContent = 'Authenticate';
    }
  });

  // Pre-load records silently
  fetchDbRecords();
});
