const API_ORIGIN = window.location.port === "5500"
    ? `${window.location.protocol}//${window.location.hostname}:8080`
    : "";
const API_BASE = `${API_ORIGIN}/studentcontroller`;

const form = document.querySelector("#student-form");
const tableBody = document.querySelector("#student-table-body");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const countElement = document.querySelector("#student-count");
const statusMessage = document.querySelector("#status-message");

let students = [];

async function request(url, options = {}) {
    const response = await fetch(url, options);
    const rawBody = await response.text();
    let body = rawBody;

    if (rawBody) {
        try {
            body = JSON.parse(rawBody);
        } catch {
            body = rawBody;
        }
    }

    if (!response.ok) {
        const message = typeof body === "object" && body !== null
            ? body.message || body.error
            : body;
        throw new Error(message || `Request failed (${response.status})`);
    }

    return body;
}

function showStatus(message, kind = "") {
    statusMessage.textContent = message;
    statusMessage.dataset.kind = kind;
}

function valueOrDash(value) {
    return value === null || value === undefined || value === "" ? "—" : String(value);
}

function createCell(value) {
    const cell = document.createElement("td");
    cell.textContent = valueOrDash(value);
    return cell;
}

function renderStudents() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const visibleStudents = students.filter((student) =>
        Object.values(student).some((value) =>
            String(value ?? "").toLocaleLowerCase().includes(query)
        )
    );

    tableBody.replaceChildren();
    countElement.textContent = String(students.length);
    emptyState.hidden = visibleStudents.length > 0;

    for (const student of visibleStudents) {
        const row = document.createElement("tr");
        row.append(
            createCell(student.id),
            createCell(student.name),
            createCell(student.email),
            createCell(student.dep),
            createCell(student.year),
            createCell(student.admission_date),
            createCell(student.fee_status)
        );

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", `Delete student ${student.id}`);
        deleteButton.addEventListener("click", () => deleteStudent(student.id));
        actionCell.append(deleteButton);
        row.append(actionCell);
        tableBody.append(row);
    }
}

async function loadStudents(message = "") {
    try {
        const result = await request(`${API_BASE}/getall`);
        if (!Array.isArray(result)) {
            throw new Error("The server returned an unexpected student list.");
        }
        students = result;
        renderStudents();
        showStatus(message);
    } catch (error) {
        showStatus(`Could not load students: ${error.message}`, "error");
    }
}

async function deleteStudent(id) {
    if (!window.confirm(`Delete student ${id}?`)) {
        return;
    }

    try {
        await request(`${API_BASE}/delete?id=${encodeURIComponent(id)}`, {
            method: "DELETE"
        });
        await loadStudents(`Student ${id} deleted.`);
    } catch (error) {
        showStatus(`Could not delete student: ${error.message}`, "error");
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    const student = {
        id: Number(formData.get("id")),
        name: formData.get("name").trim(),
        email: formData.get("email").trim(),
        phone: formData.get("phone").trim(),
        dep: formData.get("dep").trim(),
        year: Number(formData.get("year")),
        admission_date: formData.get("admission_date"),
        fee_status: formData.get("fee_status").trim()
    };

    submitButton.disabled = true;
    try {
        await request(`${API_BASE}/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });
        form.reset();
        await loadStudents("Student added.");
    } catch (error) {
        showStatus(`Could not add student: ${error.message}`, "error");
    } finally {
        submitButton.disabled = false;
    }
});

document.querySelector("#lookup-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const id = document.querySelector("#lookup-id").value.trim();

    try {
        const student = await request(`${API_BASE}/get/${encodeURIComponent(id)}`);
        const index = students.findIndex((item) => String(item.id) === String(student.id));
        if (index === -1) {
            students.unshift(student);
        } else {
            students[index] = student;
        }
        searchInput.value = String(student.id);
        renderStudents();
        showStatus(`Found ${student.name} (ID ${student.id}).`, "success");
        const row = [...tableBody.rows].find((tableRow) => tableRow.cells[0].textContent === String(student.id));
        row?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    } catch (error) {
        showStatus(`Could not find student: ${error.message}`, "error");
    }
});

searchInput.addEventListener("input", renderStudents);
document.querySelector("#refresh-button").addEventListener("click", () => loadStudents("List refreshed."));

loadStudents();