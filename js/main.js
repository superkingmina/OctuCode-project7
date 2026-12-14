let statusBadge = document.getElementById("status-badge");

let statusBtn = document.getElementById("status-btn");

let jobTitle = document.getElementById("job-title");

let themeBtn = document.getElementById("theme-btn");

function changeStatus() {
    if (statusBadge.textContent === 'available') {
        statusBadge.textContent = "busy now";
        statusBtn.textContent = "set status to Availabe";
        statusBadge.classList.add('busy');
        jobTitle.classList.add('busy');
        
    } else {
        statusBadge.textContent = "available";
        statusBtn.textContent = "set status to busy";
        statusBadge.classList.remove('busy');
        jobTitle.classList.remove('busy');
    }
}


function changeTheme(){
    if(themeBtn.textContent === "dark mode"){
        document.body.classList.add("dark");
        themeBtn.textContent = "light mode";

    }else{
        document.body.classList.remove("dark");
        themeBtn.textContent = "dark mode";
    }
}

statusBtn.addEventListener('click', changeStatus);

themeBtn.addEventListener('click', changeTheme);



if (localStorage.getItem("status") === "busy") {
    changeStatus();
}

if (localStorage.getItem("theme") === "dark") {
    changeTheme();
}