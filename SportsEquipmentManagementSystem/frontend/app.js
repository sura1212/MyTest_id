const API_BASE = "http://localhost:8080";

const form = document.querySelector("#equipment-form");
const inventoryBody = document.querySelector("#inventory-body");
const message = document.querySelector("#message");
const submitButton = document.querySelector("#submit-button");
const cancelEditButton = document.querySelector("#cancel-edit");
const formHeading = document.querySelector("#form-heading");
const idInput = document.querySelector("#equipment-id");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Cannot connect to the backend. Make sure Spring Boot is running on port 8080.");
  }

  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || `Request failed (${response.status}).`);
  }

  if (response.status === 204) return null;
  const contentType = response.headers.get("content-type") || "";
  return contentType.includes("application/json") ? response.json() : response.text();
}

function makeCell(value, className = "") {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  cell.textContent = value ?? "";
  return cell;
}

function renderInventory(items) {
  inventoryBody.replaceChildren();

  document.querySelector("#equipment-count").textContent = items.length;
  document.querySelector("#unit-count").textContent = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  if (items.length === 0) {
    const row = document.createElement("tr");
    const cell = makeCell("No equipment yet. Add your first item above.", "empty-state");
    cell.colSpan = 8;
    row.append(cell);
    inventoryBody.append(row);
    return;
  }

  for (const item of items) {
    const row = document.createElement("tr");
    row.append(makeCell(item.name, "equipment-name"));
    row.append(makeCell(item.sportCategory));
    row.append(makeCell(item.brand));
    row.append(makeCell(item.quantity));
    row.append(makeCell(Number(item.price).toLocaleString(undefined, {
      style: "currency",
      currency: "INR",
    })));
    row.append(makeCell(item.date));

    const conditionCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `condition${item.equipmentCondition === "Needs repair" ? " condition-repair" : ""}`;
    badge.textContent = item.equipmentCondition || "Unknown";
    conditionCell.append(badge);
    row.append(conditionCell);

    const actions = document.createElement("td");
    const actionGroup = document.createElement("div");
    actionGroup.className = "row-actions";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "row-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => startEdit(item));
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "row-button delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteEquipment(item));
    actionGroup.append(editButton, deleteButton);
    actions.append(actionGroup);
    row.append(actions);
    inventoryBody.append(row);
  }
}

async function loadInventory() {
  inventoryBody.replaceChildren();
  const row = document.createElement("tr");
  const cell = makeCell("Loading inventory…", "empty-state");
  cell.colSpan = 8;
  row.append(cell);
  inventoryBody.append(row);

  try {
    const items = await request("/all");
    renderInventory(items);
  } catch (error) {
    renderInventory([]);
    showMessage(error.message, true);
  }
}

function startEdit(item) {
  idInput.value = item.id;
  for (const field of ["name", "sportCategory", "brand", "quantity", "price", "date", "equipmentCondition"]) {
    form.elements[field].value = item[field] ?? "";
  }
  formHeading.textContent = "Edit equipment";
  submitButton.textContent = "Save changes";
  cancelEditButton.classList.remove("hidden");
  showMessage("");
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetForm() {
  form.reset();
  idInput.value = "";
  formHeading.textContent = "Add equipment";
  submitButton.textContent = "Add equipment";
  cancelEditButton.classList.add("hidden");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = idInput.value;
  const equipment = {
    name: form.elements.name.value.trim(),
    sportCategory: form.elements.sportCategory.value.trim(),
    brand: form.elements.brand.value.trim(),
    quantity: Number(form.elements.quantity.value),
    price: Number(form.elements.price.value),
    date: form.elements.date.value,
    equipmentCondition: form.elements.equipmentCondition.value,
  };

  submitButton.disabled = true;
  showMessage(id ? "Saving changes…" : "Adding equipment…");
  try {
    await request(id ? `/update/${encodeURIComponent(id)}` : "/sports", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(equipment),
    });
    resetForm();
    showMessage(id ? "Equipment updated." : "Equipment added.");
    await loadInventory();
  } catch (error) {
    showMessage(error.message, true);
  } finally {
    submitButton.disabled = false;
  }
});

async function deleteEquipment(item) {
  if (!window.confirm(`Delete "${item.name}" from inventory?`)) return;
  showMessage("Deleting equipment…");
  try {
    await request(`/delete/${encodeURIComponent(item.id)}`, { method: "DELETE" });
    showMessage("Equipment deleted.");
    await loadInventory();
  } catch (error) {
    showMessage(error.message, true);
  }
}

cancelEditButton.addEventListener("click", () => {
  resetForm();
  showMessage("");
});
document.querySelector("#refresh-button").addEventListener("click", loadInventory);

loadInventory();
