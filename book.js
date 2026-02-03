document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    const dateInputs = form.querySelectorAll(".date-flex input[type='number']");
    const checkbox = form.querySelector(".date-flex input[type='checkbox']");

    /* Disable date fields if checkbox is checked */
    if (checkbox) {
      checkbox.addEventListener("change", () => {
        dateInputs.forEach(input => {
          input.disabled = checkbox.checked;
          if (checkbox.checked) input.value = "";
        });
      });
    }

    /* Form submission */
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const requiredInputs = form.querySelectorAll("input[required]");
      let valid = true;

      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          input.style.border = "2px solid red";
          valid = false;
        } else {
          input.style.border = "1px solid #ccc";
        }
      });

      /* Date validation (if checkbox not checked) */
      if (!checkbox.checked) {
        const [mm, dd, yyyy] = dateInputs;

        if (
          !mm.value || !dd.value || !yyyy.value ||
          mm.value < 1 || mm.value > 12 ||
          dd.value < 1 || dd.value > 31 ||
          yyyy.value.length !== 4
        ) {
          alert("Please enter a valid date or select 'No preference'.");
          return;
        }
      }

      if (!valid) {
        alert("Please fill all required fields.");
        return;
      }

      alert("Form submitted successfully! Our team will contact you shortly.");
      form.reset();
    });
  });
});
