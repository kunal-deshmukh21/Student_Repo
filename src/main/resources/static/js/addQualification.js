    document.addEventListener("DOMContentLoaded", function () {
        const form = document.querySelector("#qualificationForm");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (validateForm()) {
                submitForm();
            }
        });

        function validateForm() {
            const qualification = document.querySelector("#qualification").value.trim();


            if (qualification.length < 3) {
                Swal.fire("Invalid Qualification", "Qualification must be at least 3 characters long.", "warning");
                return false;
            }
            return true;
        }

        function submitForm() {
            const formData = new FormData(form);

            fetch("/api/addQualificationData", {
                method: "POST",
                body: formData
            })

                .then(response => {
                    if (response.ok) {
                        Swal.fire({
                            title: "Success!",
                            text: "Qualification data submitted successfully!",
                            icon: "success",
                            confirmButtonText: "OK"
                        }).then(() => {
                            form.reset();
                        });
                    } else {
                        Swal.fire("Error", "Error submitting the form. Please try again.", "error");
                    }
                })
                .catch(error => {
                    console.error("Error:", error);
                    Swal.fire("Error", "Something went wrong.", "error");
                });
        }
    });

