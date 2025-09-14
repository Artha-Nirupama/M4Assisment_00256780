const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');
  const errorMessage = document.getElementById('errorMessage');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');
  const btnSpinner = document.getElementById('btnSpinner');

  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Show loading spinner
    btnText.textContent = 'Sending...';
    btnSpinner.classList.remove('d-none');
    submitBtn.disabled = true;

    const formData = new FormData(form);

    fetch(form.action, {
      method: form.method,
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
    .then(response => {
      if (response.ok) {
        successMessage.classList.remove('d-none');
        errorMessage.classList.add('d-none');
        form.reset();
      } else {
        throw new Error('Network response was not ok');
      }
    })
    .catch(() => {
      errorMessage.classList.remove('d-none');
      successMessage.classList.add('d-none');
    })
    .finally(() => {
      // Hide spinner and reset button
      btnText.textContent = 'Send Message';
      btnSpinner.classList.add('d-none');
      submitBtn.disabled = false;
    });
  });