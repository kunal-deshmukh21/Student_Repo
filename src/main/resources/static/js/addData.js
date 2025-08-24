document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("#studentForm");
    let qualifications = [];
    let rowCount = 1;

    // ---------- Form Submit ----------
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (validateForm() && validateEducationTable()) {
            submitForm();
        }
    });

    // ---------- Form Validation ----------
    function validateForm() {
        const name = document.querySelector("#name").value.trim();
        const dob = document.querySelector("#dob").value;
        const mobile = document.querySelector("#mobile_no").value.trim();
        const email = document.querySelector("#email").value.trim();
        const password = document.querySelector("#n_password").value.trim();
        const rePassword = document.querySelector("#re_password").value.trim();
        const profileImage = document.querySelector("#profile_image").files[0];
        if (name.length < 3) {
            Swal.fire("Invalid Name", "Full Name must be at least 3 characters long.", "warning")
                .then(() => document.querySelector("#name").focus());
            return false;
        }

        if (!dob) {
            Swal.fire("Missing DOB", "Please select your Date of Birth.", "warning")
                .then(() => document.querySelector("#dob").focus());
            return false;
        }

        if (!/^[0-9]{10}$/.test(mobile)) {
            Swal.fire("Invalid Mobile", "Please enter a valid 10-digit mobile number.", "warning")
                .then(() => document.querySelector("#mobile_no").focus());
            return false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            Swal.fire("Invalid Email", "Please enter a valid email address.", "warning")
                .then(() => document.querySelector("#email").focus());
            return false;
        }

        if (password.length < 6) {
            Swal.fire("Weak Password", "Password must be at least 6 characters long.", "warning")
                .then(() => document.querySelector("#n_password").focus());
            return false;
        }

        if (password !== rePassword) {
            Swal.fire("Password Mismatch", "Passwords do not match.", "warning")
                .then(() => document.querySelector("#re_password").focus());
            return false;
        }

        if (!profileImage) {
            Swal.fire("Missing Image", "Please upload a profile picture.", "warning")
                .then(() => document.querySelector("#profile_image").focus());
            return false;
        }

        return true;
    }

    function validateEducationTable() {
        const rows = document.querySelectorAll("#educationTableBody tr");

        for (let index = 0; index < rows.length; index++) {
            const row = rows[index];
            const rowNumber = index + 1;

            const select = row.querySelector("select");
            const institute = row.querySelector("input[name='institute_name']");
            const passingDate = row.querySelector("input[name='passing_date']");
            const percentage = row.querySelector("input[name='percentage']");

            if (!select.value) {
                Swal.fire("Invalid Selection", `Please select education type for row ${rowNumber}`, "warning")
                    .then(() => select.focus());
                return false; // stop immediately
            }

            if (!institute.value || institute.value.trim().length < 4) {
                Swal.fire("Invalid Institute", `Institute name must be at least 4 characters for row ${rowNumber}`, "warning")
                    .then(() => institute.focus());
                return false;
            }

            if (!passingDate.value) {
                Swal.fire("Invalid Date", `Please select passing date for row ${rowNumber}`, "warning")
                    .then(() => passingDate.focus());
                return false;
            }

            const [d, m, y] = passingDate.value.split("/");
            if (parseInt(y) < 2000) {
                Swal.fire("Invalid Date", `Passing date must be after year 2000 for row ${rowNumber}`, "warning")
                    .then(() => passingDate.focus());
                return false;
            }

            const percValue = percentage.value.trim();
            if (!/^\d+(\.\d+)?$/.test(percValue)) {
                Swal.fire("Invalid Value", `Percentage/CGPA must be a positive decimal number for row ${rowNumber}`, "warning")
                    .then(() => percentage.focus());
                return false;
            }
        }

        return true; // only if all rows are valid
    }

    function collectEducationData() {
        const rows = document.querySelectorAll("#educationTableBody tr");
        const educationData = [];

        rows.forEach((row, index) => {
            const education_type = row.querySelector("select").value;
            const institute_name = row.querySelector("input[name='institute_name']").value.trim();
            const passing_date = row.querySelector("input[name='passing_date']").value.trim();
            const percentage = row.querySelector("input[name='percentage']").value.trim();

            educationData.push({
                id: index + 1,
                education_type,
                institute_name,
                passing_date,
                percentage
            });
        });

        return educationData;
    }



    // ---------- Submit Form ----------
    // function submitForm() {
    //     const formData = new FormData();

    //     formData.append("name", document.querySelector("#name").value.trim());
    //     formData.append("dob", document.querySelector("#dob").value.trim());
    //     formData.append("mobile_no", document.querySelector("#mobile_no").value.trim());
    //     formData.append("email", document.querySelector("#email").value.trim());
    //     formData.append("n_password", document.querySelector("#n_password").value.trim());
    //     formData.append("re_password", document.querySelector("#re_password").value.trim());

    //     // If file upload exists
    //     const profileImage = document.querySelector("#profile_image").files[0];
    //     if (profileImage) {
    //         formData.append("profile_image", profileImage);
    //     }
    //     // call the helper function
    //     const educationData = collectEducationData();
    //     formData.append("educationData", JSON.stringify(educationData));

    //     // console.log("FormData to be sent:");
    //     // for (let pair of formData.entries()) {
    //     //     console.log(pair[0] + ": ", pair[1]);
    //     // }

    //     fetch("/api/addStudentData", {
    //         method: "POST",
    //         body: formData
    //     })
    //         .then(response => {
    //             if (response.ok) {
    //                 Swal.fire({
    //                     title: "Success!",
    //                     text: "Student data submitted successfully!",
    //                     icon: "success",
    //                     confirmButtonText: "OK"
    //                 }).then(() => form.reset());
    //             } else {
    //                 Swal.fire("Error", "Error submitting the form. Please try again.", "error");
    //             }
    //         })
    //         .catch(error => {
    //             console.error("Error:", error);
    //             Swal.fire("Error", "Something went wrong.", "error");
    //         });
    // }

    async function submitForm() {
        // Collect data into a single object
        const studentData = {
            name: document.querySelector("#name").value.trim(),
            dob: document.querySelector("#dob").value.trim(),
            mobileNo: document.querySelector("#mobile_no").value.trim(),
            email: document.querySelector("#email").value.trim(),
            n_password: document.querySelector("#n_password").value.trim(),
            re_password: document.querySelector("#re_password").value.trim(),
            educationData: collectEducationData()
        };

        // AES key (must match backend)
        const secretKey = CryptoJS.enc.Utf8.parse("1234567890123456"); // 16 chars

        // Encrypt student data
        const dataIv = CryptoJS.lib.WordArray.random(16); // 16-byte random IV
        const encryptedDataObj = CryptoJS.AES.encrypt(JSON.stringify(studentData), secretKey, {
            iv: dataIv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });

        // Prepare base64 strings for IV and ciphertext
        const dataCiphertextBase64 = encryptedDataObj.ciphertext.toString(CryptoJS.enc.Base64);
        const dataIvBase64 = dataIv.toString(CryptoJS.enc.Base64);

        // Encrypt image (if selected)
        let combinedPayload = { data: dataIvBase64 + ":" + dataCiphertextBase64 };
        const profileImage = document.querySelector("#profile_image").files[0];
        if (profileImage) {
            const base64Image = await fileToBase64(profileImage);
            const imageIv = CryptoJS.lib.WordArray.random(16);
            const encryptedImageObj = CryptoJS.AES.encrypt(base64Image, secretKey, {
                iv: imageIv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7
            });

            const imageCiphertextBase64 = encryptedImageObj.ciphertext.toString(CryptoJS.enc.Base64);
            const imageIvBase64 = imageIv.toString(CryptoJS.enc.Base64);

            combinedPayload.image = imageIvBase64 + ":" + imageCiphertextBase64;
        }

        // Send encrypted payload to backend
        fetch("/api/addStudentData", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ payload: JSON.stringify(combinedPayload) })
        })
            .then(response => {
                if (response.ok) {
                    Swal.fire({
                        title: "Success!",
                        text: "Student data submitted securely!",
                        icon: "success",
                        confirmButtonText: "OK"
                    }).then(() => window.location.reload());
                } else {
                    Swal.fire("Error", "Error submitting the form.", "error");
                }
            })
            .catch(err => {
                console.error(err);
                Swal.fire("Error", "Something went wrong.", "error");
            });
    }

    // Helper: convert file to Base64
    function fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }

    // ---------- Update Row Action Buttons ----------
    function updateActionButtons() {
        const rows = document.querySelectorAll("#educationTableBody tr");
        rows.forEach((row, index) => {
            row.querySelector(".srNo").textContent = index + 1;
            const actionCell = row.querySelector("td:last-child");
            if (rows.length === 1) {
                actionCell.innerHTML = `<button type="button" class="btn btn-success btn-sm addRow"><i class="bi bi-plus"></i></button>`;
            } else if (index === rows.length - 1) {
                actionCell.innerHTML = `
                    <button type="button" class="btn btn-success btn-sm addRow"><i class="bi bi-plus"></i></button>
                    <button type="button" class="btn btn-danger btn-sm removeRow"><i class="bi bi-trash"></i></button>`;
            } else {
                actionCell.innerHTML = `<button type="button" class="btn btn-danger btn-sm removeRow"><i class="bi bi-trash"></i></button>`;
            }
        });
    }

    // ---------- Initialize Flatpickr with pre-filled value ----------
    function initializeFlatpickr(selector, options = {}, iconClass = null) {
        const elements = document.querySelectorAll(selector);
        const instances = [];
        elements.forEach(el => {
            let defaultDate = null;
            if (el.value) {
                const [d, m, y] = el.value.split("/");
                if (d && m && y && parseInt(y) >= 1900) {
                    defaultDate = new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
                }
            }

            const fpInstance = flatpickr(el, {
                dateFormat: "d/m/Y",
                allowInput: true,
                maxDate: "today",
                ...options,
                defaultDate: defaultDate,
                parseDate: (datestr, format) => {
                    const parts = datestr.split("/");
                    if (parts.length === 3) {
                        return new Date(parts[2], parts[1] - 1, parts[0]);
                    }
                    return new Date(datestr);
                },
                formatDate: (date, format) => {
                    const day = String(date.getDate()).padStart(2, "0");
                    const month = String(date.getMonth() + 1).padStart(2, "0");
                    const year = date.getFullYear();
                    return `${day}/${month}/${year}`;
                }
            });
            instances.push(fpInstance);

            if (iconClass) {
                const icons = el.parentElement.querySelectorAll(`.${iconClass}`);
                icons.forEach(icon => icon.addEventListener("click", () => fpInstance.open()));
            }
        });
        return instances;
    }

    function initializePassingDatepicker(selector) {
        return initializeFlatpickr(selector, { minDate: "2000-01-01", maxDate: "today" }, "date_icon");
    }

    initializeFlatpickr("#dob", { minDate: "2000-01-01" }, "date_icon");
    initializePassingDatepicker("#passing_date_1");

    function initializeNewRowPassingDate(rowCount) {
        initializePassingDatepicker(`#passing_date_${rowCount}`);
    }

    // ---------- Bootstrap Validation ----------
    (function () {
        const forms = document.querySelectorAll('.needs-validation');
        Array.from(forms).forEach(function (form) {
            form.addEventListener('submit', function (event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            }, false);
        });
    })();

    // ---------- Fetch Qualifications ----------
    fetch("/api/getQualifications")
        .then(response => response.json())
        .then(data => {
            qualifications = data;
            populateInitialEducationDropdown();
        })
        .catch(error => console.error("Error fetching qualifications:", error));

    function populateInitialEducationDropdown() {
        const select = document.querySelector("#education_type_1");
        select.innerHTML = `<option value="">Please Select</option>`;
        qualifications.forEach(q => {
            select.innerHTML += `<option value="${q.id}">${q.qualification}</option>`;
        });
        initializeSelect2("education_type_1");
    }

    // ---------- Add / Remove Row ----------
    document.addEventListener("click", function (e) {
        if (e.target.closest(".addRow")) {
            rowCount++;
            const tableBody = document.getElementById("educationTableBody");
            const newRow = document.createElement("tr");
            newRow.innerHTML = `
                <td class="srNo"></td> 
                <td>
                    <select class="form-select" name="education_type" id="education_type_${rowCount}">
                        <option value="">Please Select</option>
                        ${qualifications.map(q => `<option value="${q.id}">${q.qualification}</option>`).join('')}
                    </select>
                </td>
                <td><input type="text" class="form-control" name="institute_name" id="institute_name_${rowCount}" required></td>
                <td>
                    <div class="input-group">
                        <input type="text" class="form-control datepicker" name="passing_date" id="passing_date_${rowCount}" placeholder="DD/MM/YYYY" required>
                        <span class="input-group-text date_icon"><i class="bi bi-calendar-date"></i></span>
                    </div>
                </td>
                <td><input type="text" class="form-control" name="percentage" id="percentage_${rowCount}" required></td>
                <td>
                    <button type="button" class="btn btn-success btn-sm addRow"><i class="bi bi-plus"></i></button>
                    <button type="button" class="btn btn-danger btn-sm removeRow"><i class="bi bi-trash"></i></button>
                </td>`;
            tableBody.appendChild(newRow);
            updateActionButtons();
            initializeNewRowPassingDate(rowCount);
            initializeSelect2(`education_type_${rowCount}`);
        }

        if (e.target.closest(".removeRow")) {
            e.target.closest("tr").remove();
            updateActionButtons();
        }
    });

    // ---------- Initialize Select2 ----------
    function initializeSelect2(selectId) {
        $(`#${selectId}`).select2({
            placeholder: "Select Qualification",
            width: '80%'
        });
    }
});


$(document).ready(function () {
    loadStudentTable();
});


// function loadStudentTable() {
//     $('#studentTable').DataTable({
//         ajax: {
//             url: '/api/getAllStudents', // backend endpoint to fetch all students
//             dataSrc: ''
//         },
//         columns: [
//             { data: 'id' },
//             { data: 'name' },
//             {
//                 data: 'dob',
//                 render: function (data) {
//                     if (data) {
//                         const d = new Date(data);
//                         return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
//                     }
//                     return '';
//                 }
//             },
//             { data: 'mobileNo' },
//             { data: 'email' },
//             { data: 'password' },
//             {
//                 data: 'profileImagePath',
//                 render: function (data) {
//                     return data
//                         ? `<a href="/api/getImage?path=${data}" download>
//                             <img src="/api/getImage?path=${data}" width="50" height="50" class="rounded-circle"/>
//                         </a>`
//                         : '';
//                 }
//             },
//             {
//                 data: null,
//                 render: function (data, type, row) {
//                     return `<button class="btn btn-info btn-sm view-education" data-id="${row.id}"><i class="bi bi-eye"></i></button>`;
//                 }
//             },
//             {
//                 data: null,
//                 render: function (data, type, row) {
//                     return `
//                         <button class="btn btn-warning btn-sm editStudent" data-id="${row.id}"><i class="bi bi-pencil"></i></button>
//                         <button class="btn btn-danger btn-sm deleteStudent" data-id="${row.id}"><i class="bi bi-trash"></i></button>
//                     `;
//                 }
//             }
//         ],
//         destroy: true, // allows re-initialization
//         responsive: true
//     });
// }

async function loadStudentTable() {
    const response = await fetch('/api/getAllStudents');
    const encryptedData = await response.text(); // Base64 string from backend

    const key = CryptoJS.enc.Utf8.parse("1234567890123456"); // must match Java key

    // parse base64 into ciphertext
    const cipherParams = CryptoJS.lib.CipherParams.create({
        ciphertext: CryptoJS.enc.Base64.parse(encryptedData)
    });

    const decrypted = CryptoJS.AES.decrypt(cipherParams, key, {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
    });

    const jsonString = decrypted.toString(CryptoJS.enc.Utf8);

    const students = JSON.parse(jsonString);

    $('#studentTable').DataTable({
        data: students,
        columns: [
            {
                data: null,
                render: function (data, type, row, meta) {
                    return meta.row + 1;  // Sr. No.
                }
            },

            { data: 'name' },
            {
                data: 'dob',
                render: function (data) {
                    if (data) {
                        const d = new Date(data);
                        return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
                    }
                    return '';
                }
            },
            { data: 'mobileNo' },
            { data: 'email' },
            { data: 'password' },
            {
                data: 'profileImagePath',
                render: function (data) {
                    return data
                        ? `<a href="/api/getImage?path=${data}" download>
                              <img src="/api/getImage?path=${data}" width="50" height="50" class="rounded-circle"/>
                           </a>`
                        : '';
                }
            },
            {
                data: null,
                render: function (data, type, row) {
                    return `<button class="btn btn-info btn-sm view-education" data-id="${row.id}">
                                <i class="bi bi-eye"></i>
                            </button>`;
                }
            },
            {
                data: null,
                render: function (data, type, row) {
                    return `
                        <button class="btn btn-warning btn-sm editStudent" data-id="${row.id}">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-danger btn-sm deleteStudent" data-id="${row.id}">
                            <i class="bi bi-trash"></i>
                        </button>
                    `;
                }
            }
        ],
        destroy: true,
        responsive: true
    });
}



let educationTable;

$(document).on("click", ".view-education", function () {
    let rowData = $('#studentTable').DataTable().row($(this).parents('tr')).data();


    if (!rowData || !rowData.educationList) {
        Swal.fire("No Education Data", "This student has no education records.", "info");
        return;
    }

    // Destroy old table if exists
    if (educationTable) {
        educationTable.clear().destroy();
    }

    // Initialize education DataTable
    educationTable = $('#educationTable').DataTable({
        data: rowData.educationList,
        columns: [
            {
                data: null,
                render: function (data, type, row, meta) {
                    return meta.row + 1;  // Sr. No.
                }
            },
            { data: "education_type" },
            { data: "institute_name" },
            { data: "passing_date" },
            { data: "percentage" }
        ],
        destroy: true
    });

    $('#educationModal').modal('show');
});


$(document).on("click", ".editStudent", function () {
    const studentId = $(this).data("id");

    Swal.fire({
        title: "Edit Student?",
        text: "You are about to edit this student's data.",
        icon: "info",
        showCancelButton: true,
        confirmButtonText: "Yes, edit",
        cancelButtonText: "Cancel"
    }).then((result) => {
        if (result.isConfirmed) {
            // Redirect to update page with studentId as query param
            window.location.href = `/test/updateStudentData?id=${studentId}`;
        }
    });
});


// $(document).on("click", ".deleteStudent", function () {
//     const studentId = $(this).data("id");

//     Swal.fire({
//         title: "Are you sure?",
//         text: "You won't be able to revert this!",
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonText: "Yes, delete it!"
//     }).then((result) => {
//         if (result.isConfirmed) {
//             fetch(`/api/deleteStudent/${studentId}`, {
//                 method: 'DELETE'
//             })
//                 .then(response => {
//                     if (response.ok) {
//                         Swal.fire(
//                             "Deleted!",
//                             "Student record has been deleted.",
//                             "success"
//                         );
//                         loadStudentTable(); // your function that fetches, decrypts, and populates
//                     } else {
//                         Swal.fire("Error", "Unable to delete student.", "error");
//                     }
//                 })
//                 .catch(err => {
//                     console.error(err);
//                     Swal.fire("Error", "Something went wrong.", "error");
//                 });
//         }
//     });

// });


$(document).on("click", ".deleteStudent", function () {
    const studentId = $(this).data("id");

    // Encrypt the studentId before sending
    const key = CryptoJS.enc.Utf8.parse("1234567890123456"); // same as backend key
    const encryptedId = CryptoJS.AES.encrypt(studentId.toString(), key, {
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7
    }).toString();

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`/api/deleteStudent?id=${encodeURIComponent(encryptedId)}`, {
                method: 'DELETE'
            })
                .then(response => {
                    if (response.ok) {
                        Swal.fire("Deleted!", "Student record has been deleted.", "success");
                        loadStudentTable(); // refresh table
                    } else {
                        Swal.fire("Error", "Unable to delete student.", "error");
                    }
                })
                .catch(err => {
                    console.error(err);
                    Swal.fire("Error", "Something went wrong.", "error");
                });
        }
    });
});
