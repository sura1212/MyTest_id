const API_URL = window.location.port === "5501"
    ? `${window.location.protocol}//${window.location.hostname}:8080/api/advertisements`
    : "/api/advertisements";

const form = document.querySelector("#campaign-form");
const rows = document.querySelector("#campaign-rows");
const loadingState = document.querySelector("#loading-state");
const notice = document.querySelector("#notice");
const submitButton = document.querySelector("#submit-button");
const formTitle = document.querySelector("#form-title");
const cancelEditButton = document.querySelector("#cancel-edit");
const idInput = form.elements.namedItem("id");
let editingId = null;
let campaigns = [];

document.querySelector("#today-label").textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
}).format(new Date());

function showNotice(message, type = "error") {
    notice.textContent = message;
    notice.classList.toggle("success", type === "success");
    notice.hidden = false;
}

function clearNotice() {
    notice.hidden = true;
    notice.textContent = "";
    notice.classList.remove("success");
}

async function request(path = "", options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            ...options.headers
        }
    });

    if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || `Request failed (${response.status}).`);
    }

    if (response.status === 204) return null;
    return response.json();
}

function makeCell(text) {
    const cell = document.createElement("td");
    cell.textContent = text || "—";
    return cell;
}

function statusClass(status) {
    const normalized = (status || "").toLowerCase();
    if (normalized === "active") return "status-active";
    if (normalized === "planned") return "status-planned";
    if (normalized === "paused") return "status-paused";
    if (normalized === "completed") return "status-completed";
    return "";
}

function formatBudget(value) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return "—";
    return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2
    }).format(amount);
}

function renderCampaigns() {
    rows.replaceChildren();

    const totalBudget = campaigns.reduce((total, campaign) => {
        const amount = Number(campaign.campaignBudget);
        return total + (Number.isFinite(amount) ? amount : 0);
    }, 0);

    document.querySelector("#total-count").textContent = campaigns.length.toLocaleString();
    document.querySelector("#active-count").textContent = campaigns.filter(
        campaign => (campaign.campaignStatus || "").toLowerCase() === "active"
    ).length.toLocaleString();
    document.querySelector("#budget-total").textContent = formatBudget(totalBudget);

    if (campaigns.length === 0) {
        loadingState.className = "empty-state";
        loadingState.textContent = "No campaigns yet. Create your first campaign using the form below.";
        loadingState.hidden = false;
        return;
    }
    loadingState.className = "loading-state";
    loadingState.hidden = true;

    campaigns.forEach(campaign => {
        const row = document.createElement("tr");
        const details = document.createElement("td");
        const title = document.createElement("span");
        title.className = "campaign-title";
        title.textContent = campaign.advertisementTitle || "Untitled campaign";
        const owner = document.createElement("span");
        owner.className = "campaign-owner";
        owner.textContent = `${campaign.name || "Unknown advertiser"} · #${campaign.id}`;
        details.append(title, owner);
        row.append(details);
        row.append(makeCell(campaign.platform));
        row.append(makeCell(campaign.advertisementType));
        row.append(makeCell(formatBudget(campaign.campaignBudget)));
        row.append(makeCell(campaign.date || campaign.endDate
            ? `${campaign.date || "—"} – ${campaign.endDate || "—"}`
            : "No dates"));

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = `status-pill ${statusClass(campaign.campaignStatus)}`.trim();
        status.textContent = campaign.campaignStatus || "Unknown";
        statusCell.append(status);
        row.append(statusCell);

        const actions = document.createElement("td");
        const actionGroup = document.createElement("div");
        actionGroup.className = "row-actions";
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "action-button";
        editButton.dataset.action = "edit";
        editButton.dataset.id = campaign.id;
        editButton.textContent = "Edit";
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "action-button delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = campaign.id;
        deleteButton.textContent = "Delete";
        actionGroup.append(editButton, deleteButton);
        actions.append(actionGroup);
        row.append(actions);
        rows.append(row);
    });

}

async function loadCampaigns(clearMessage = true) {
    if (clearMessage) clearNotice();
    loadingState.className = "loading-state";
    loadingState.hidden = false;
    loadingState.textContent = "Loading your campaigns…";

    try {
        const result = await request();
        if (!Array.isArray(result)) throw new Error("The server returned an unexpected campaign list.");
        campaigns = result;
        renderCampaigns();
        return true;
    } catch (error) {
        loadingState.hidden = false;
        loadingState.textContent = "Could not load campaigns.";
        showNotice(`Unable to load campaigns. ${error.message}`);
        return false;
    }
}

function resetForm() {
    form.reset();
    editingId = null;
    idInput.disabled = false;
    formTitle.textContent = "Create a campaign";
    submitButton.textContent = "Save campaign";
    cancelEditButton.hidden = true;
    clearNotice();
}

function startEditing(campaign) {
    editingId = campaign.id;
    for (const [key, value] of Object.entries(campaign)) {
        const input = form.elements.namedItem(key);
        if (input) input.value = value ?? "";
    }
    idInput.disabled = true;
    formTitle.textContent = "Edit campaign";
    submitButton.textContent = "Update campaign";
    cancelEditButton.hidden = false;
    clearNotice();
    document.querySelector("#campaign-form-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    clearNotice();

    const data = Object.fromEntries(new FormData(form).entries());
    data.id = Number(data.id);
    data.campaignBudget = Number(data.campaignBudget);
    data.date = data.date || null;
    data.endDate = data.endDate || null;

    submitButton.disabled = true;
    submitButton.textContent = editingId === null ? "Saving…" : "Updating…";

    try {
        await request(editingId === null ? "" : `/${encodeURIComponent(editingId)}`, {
            method: editingId === null ? "POST" : "PUT",
            body: JSON.stringify(data)
        });
        const action = editingId === null ? "created" : "updated";
        resetForm();
        if (await loadCampaigns(false)) {
            showNotice(`Campaign ${action} successfully.`, "success");
        } else {
            showNotice(`Campaign ${action}, but the list could not be refreshed.`, "error");
        }
    } catch (error) {
        showNotice(`Unable to save campaign. ${error.message}`);
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = editingId === null ? "Save campaign" : "Update campaign";
    }
});

rows.addEventListener("click", async event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const campaign = campaigns.find(item => String(item.id) === button.dataset.id);
    if (!campaign) return;

    if (button.dataset.action === "edit") {
        startEditing(campaign);
        return;
    }

    if (!window.confirm(`Delete "${campaign.advertisementTitle || "this campaign"}"? This cannot be undone.`)) return;

    button.disabled = true;
    try {
        await request(`/${encodeURIComponent(campaign.id)}`, { method: "DELETE" });
        if (await loadCampaigns()) showNotice("Campaign deleted successfully.", "success");
    } catch (error) {
        showNotice(`Unable to delete campaign. ${error.message}`);
        button.disabled = false;
    }
});

cancelEditButton.addEventListener("click", resetForm);
document.querySelector("#refresh-button").addEventListener("click", loadCampaigns);
loadCampaigns();
