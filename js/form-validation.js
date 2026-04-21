/* ============================================================
   DC ACCOUNTANCY SERVICES — FORM VALIDATION
   Client-side validation for contact form
   ============================================================ */

(function () {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const successMessage = document.querySelector('.form-success');

  function getField(name) {
    return form.querySelector('[name="' + name + '"]');
  }

  function getFieldWrapper(input) {
    return input ? input.closest('.form-field') : null;
  }

  function setError(input, message) {
    const wrapper = getFieldWrapper(input);
    if (!wrapper) return;
    wrapper.classList.add('has-error');
    const errorEl = wrapper.querySelector('.form-error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(input) {
    const wrapper = getFieldWrapper(input);
    if (!wrapper) return;
    wrapper.classList.remove('has-error');
  }

  function validate() {
    let valid = true;

    const name = getField('name');
    const businessName = getField('business_name');
    const email = getField('email');
    const role = getField('role');
    const revenue = getField('revenue');

    // Name
    if (!name || !name.value.trim()) {
      setError(name, 'Please enter your name.');
      valid = false;
    } else {
      clearError(name);
    }

    // Business name
    if (!businessName || !businessName.value.trim()) {
      setError(businessName, 'Please enter your business name.');
      valid = false;
    } else {
      clearError(businessName);
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.value.trim()) {
      setError(email, 'Please enter your email address.');
      valid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      setError(email, 'Please enter a valid email address.');
      valid = false;
    } else {
      clearError(email);
    }

    // Role
    if (!role || !role.value) {
      setError(role, 'Please select your role.');
      valid = false;
    } else {
      clearError(role);
    }

    // Revenue
    if (!revenue || !revenue.value) {
      setError(revenue, 'Please select your approximate annual revenue.');
      valid = false;
    } else {
      clearError(revenue);
    }

    return valid;
  }

  // Live validation on blur
  ['name', 'business_name', 'email', 'role', 'revenue'].forEach(function (fieldName) {
    const input = getField(fieldName);
    if (!input) return;

    input.addEventListener('blur', function () {
      const wrapper = getFieldWrapper(input);
      if (wrapper && wrapper.classList.contains('has-error')) {
        validate();
      }
    });

    input.addEventListener('input', function () {
      const wrapper = getFieldWrapper(input);
      if (wrapper && wrapper.classList.contains('has-error')) {
        clearError(input);
      }
    });
  });

  // Submit
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validate()) {
      // Scroll to first error
      const firstError = form.querySelector('.has-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const firstInput = firstError.querySelector('input, select, textarea');
        if (firstInput) firstInput.focus();
      }
      return;
    }

    const submitBtn = form.querySelector('.form-submit');
    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;
    }

    const formData = new FormData(form);

    fetch(form.action || '/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    })
      .then(function (response) {
        if (response.ok || response.status === 200) {
          form.style.display = 'none';
          if (successMessage) successMessage.classList.add('is-visible');
        } else {
          throw new Error('Network response was not ok');
        }
      })
      .catch(function () {
        if (submitBtn) {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
        alert('There was an error submitting your enquiry. Please call us directly or try again.');
      });
  });
})();
