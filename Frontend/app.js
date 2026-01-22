const API = "http://localhost:8080/api";

function setToken(token) {
    localStorage.setItem("token", token);
}

function getToken() {
    return localStorage.getItem("token");
}

async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
        const text = await res.text();
        alert("Login failed");
        console.error(text);
        return;
    }

    const data = await res.json();
    setToken(data.token);

    if (data.user.role === "admin") {
        window.location.href = "admin.html";
    } else {
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "employee.html";
    }
}

async function toggleStatus(userId, currentStatus) {
    const newStatus = currentStatus === "active" ? "inactive" : "active";

    const res = await fetch(`${API}/users/${userId}/status`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ status: newStatus }),
    });

    if (!res.ok) {
        const text = await res.text();
        console.error(text);
        alert("Failed to update status");
        return;
    }

    alert(`User ${newStatus}`);
    listEmp(); // refresh list
}

async function createDepartment() {
    const name = document.getElementById("deptName").value;

    await fetch(`${API}/departments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ name }),
    });

    alert("Department created");
}

async function createEmployee() {
    const name = empName.value;
    const email = empEmail.value;
    const password = empPassword.value;
    const departmentId = empDept.value;

    const res = await fetch(`${API}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
            name,
            email,
            password,
            role: "employee",
            departmentId,
            joiningDate: new Date().toISOString().split("T")[0],
        }),
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.message || "Error creating employee");
        return;
    }

    alert("Employee created successfully");
}

async function listEmp() {
    const res = await fetch(`${API}/users`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    });
    if (!res.ok) {
        const text = await res.text();
        console.error("Error fetching employees:", text);
        alert("Failed to load employees");
        return;
    }

    const result = await res.json();
    const employees = result.data;

    const list = document.getElementById("employeeList");
    list.innerHTML = "";

    employees.forEach((emp) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${emp.name}</strong> (${emp.email})<br/>
            Role: ${emp.role}<br/>
            Department: ${emp.Department ? emp.Department.name : "Not Assigned"}<br/>
            Status: <b>${emp.status}</b><br/>
            <button onclick="toggleStatus('${emp.id}', '${emp.status}')">
                ${emp.status === "active" ? "Deactivate" : "Activate"}
            </button>
            <hr/>
            `;

        list.appendChild(li);
    });
}

function loadEmployeeProfile() {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) return;

    document.getElementById('profile').innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Role:</strong> ${user.role}</p>
  `;
}

async function loadDepartments() {
    const res = await fetch(`${API}/departments`, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });

    if (!res.ok) {
        console.error('Failed to load departments');
        return;
    }

    const departments = await res.json();

    const select = document.getElementById('empDept');
    select.innerHTML = '<option value="">Select Department</option>';

    departments.forEach(dep => {
        const option = document.createElement('option');
        option.value = dep.id;
        option.textContent = dep.name;
        select.appendChild(option);
    });
}

async function punchIn() {
    const res = await fetch(`${API}/attendance/punch-in`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    });

    if (!res.ok) {
        const data = await res.json().catch(() => null);
        alert(data?.message || "Cannot punch in");
        return;
    }

    document.getElementById("status").innerText = "Punched in";
}


async function punchOut() {
    const res = await fetch(`${API}/attendance/punch-out`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    });

    if (!res.ok) {
        const data = await res.json().catch(() => null);
        alert(data?.message || "Cannot punch out");
        return;
    }
    document.getElementById("status").innerText = "Punched out";
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}


