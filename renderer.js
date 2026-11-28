// Sidebar Navigation

let menuItems = document.querySelectorAll(".sidebar ul li");

let sections = document.querySelectorAll(".content-section");


menuItems.forEach(function(item) {

    item.addEventListener("click", function() {

        let page = item.getAttribute("data-page");

        menuItems.forEach(function(menu) {
            menu.classList.remove("active");
        });

        item.classList.add("active");

        sections.forEach(function(section) {
            section.classList.remove("active");
        });

        document.getElementById(page).classList.add("active");

    });

});



// Tables

let studentTable = document.getElementById("student-table");

let teacherTable = document.getElementById("teacher-table");

let courseTable = document.getElementById("course-table");



// Popup Elements

let modal = document.getElementById("modal");

let modalTitle = document.getElementById("modal-title");

let addForm = document.getElementById("add-form");

let formFields = document.getElementById("form-fields");

let cancelBtn = document.getElementById("cancel-btn");

let currentType = "";



// Form Information

let formData = {

    student: {
        title: "Add New Student",
        fields: [
            "Student ID",
            "Student Name",
            "Department",
            "Semester"
        ]
    },

    teacher: {
        title: "Add New Teacher",
        fields: [
            "Teacher ID",
            "Teacher Name",
            "Department",
            "Designation"
        ]
    },

    course: {
        title: "Add New Course",
        fields: [
            "Course ID",
            "Course Name",
            "Department",
            "Credit"
        ]
    }

};



// Open Popup Function

function openForm(type) {

    currentType = type;

    modalTitle.innerText = formData[type].title;

    formFields.innerHTML = "";

    formData[type].fields.forEach(function(field, index) {

        let group = document.createElement("div");

        group.className = "form-group";

        let label = document.createElement("label");

        label.innerText = field;

        let input = document.createElement("input");

        input.type = "text";

        input.placeholder = "Enter " + field;

        input.required = true;

        input.id = "field-" + index;

        group.appendChild(label);

        group.appendChild(input);

        formFields.appendChild(group);

    });

    modal.style.display = "flex";

}



// Add Buttons

document.getElementById("add-student").addEventListener("click", function() {

    openForm("student");

});


document.getElementById("add-teacher").addEventListener("click", function() {

    openForm("teacher");

});


document.getElementById("add-course").addEventListener("click", function() {

    openForm("course");

});



// Cancel Button

cancelBtn.addEventListener("click", function() {

    modal.style.display = "none";

    addForm.reset();

});



// Save Information

addForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let values = [];

    formData[currentType].fields.forEach(function(field, index) {

        let value = document.getElementById("field-" + index).value.trim();

        values.push(value);

    });


    let table;

    let deleteClass;


    if (currentType === "student") {

        table = studentTable;

        deleteClass = "delete-student";

    }

    else if (currentType === "teacher") {

        table = teacherTable;

        deleteClass = "delete-teacher";

    }

    else {

        table = courseTable;

        deleteClass = "delete-course";

    }


    // Check Duplicate ID

    let duplicate = false;

    for (let i = 1; i < table.rows.length; i++) {

        if (table.rows[i].cells[0].innerText.toLowerCase() === values[0].toLowerCase()) {

            duplicate = true;

            break;

        }

    }


    if (duplicate) {

        alert("This ID already exists!");

        return;

    }


    // Create New Row

    let row = table.insertRow();


    values.forEach(function(value) {

        let cell = row.insertCell();

        cell.innerText = value;

    });


    // Delete Button

    let actionCell = row.insertCell();

    let deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";

    deleteButton.className = deleteClass;

    actionCell.appendChild(deleteButton);


    // Update Dashboard

    updateCounts();


    // Close Popup

    modal.style.display = "none";

    addForm.reset();

});



// Delete Information

function deleteRow(event, className) {

    if (event.target.classList.contains(className)) {

        if (confirm("Are you sure you want to delete this information?")) {

            event.target.parentElement.parentElement.remove();

            updateCounts();

        }

    }

}


studentTable.addEventListener("click", function(event) {

    deleteRow(event, "delete-student");

});


teacherTable.addEventListener("click", function(event) {

    deleteRow(event, "delete-teacher");

});


courseTable.addEventListener("click", function(event) {

    deleteRow(event, "delete-course");

});



// Search Function

function searchTable(inputId, table) {

    let input = document.getElementById(inputId);

    input.addEventListener("keyup", function() {

        let value = input.value.toLowerCase();

        let rows = table.querySelectorAll("tr");

        rows.forEach(function(row, index) {

            if (index === 0) {
                return;
            }

            let text = row.innerText.toLowerCase();

            if (text.includes(value)) {

                row.style.display = "";

            }

            else {

                row.style.display = "none";

            }

        });

    });

}


searchTable("search-student", studentTable);

searchTable("search-teacher", teacherTable);

searchTable("search-course", courseTable);



// Dashboard Count

function updateCounts() {

    document.getElementById("student-count").innerText =
    studentTable.rows.length - 1;

    document.getElementById("teacher-count").innerText =
    teacherTable.rows.length - 1;

    document.getElementById("course-count").innerText =
    courseTable.rows.length - 1;

}


updateCounts();