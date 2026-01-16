(() => {
    'use strict';
  
    const forms = document.querySelectorAll('.needs-validation');
  
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        const numberInputs = form.querySelectorAll('input[type="number"]');
        Array.from(numberInputs).forEach(input => {
          if (input.value !== 0 || !input.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
          }
        });
  
        form.classList.add('was-validated');
      }, false);
    });
  })()