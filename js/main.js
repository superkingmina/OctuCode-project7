let statusBadge = document.getElementById("status-badge");

let statusBtn = document.getElementById("status-btn");

function changeStatus() {
    if (statusBadge.textContent === 'system is ready to work') {
        statusBadge.textContent = "system is busy right now";
        statusBtn.textContent = "set status to Availabe for working";
    } else {
        statusBadge.textContent = "system is ready to work";
        statusBtn.textContent = "set status to busy right Know";
    }
}

statusBtn.addEventListener('click', changeStatus);