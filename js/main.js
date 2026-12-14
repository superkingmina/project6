let statusBadge = document.getElementById("status-badge");

let statusBtn = document.getElementById("status-btn");

let jobTitle = document.getElementById("job-title");

let themeBtn = document.getElementById("theme-btn");

function changeStatus() {
    if (statusBadge.textContent === 'system is available for work anytime') {
        statusBadge.textContent = "system is busy right now let's try another-time";
        statusBtn.textContent = "set status to Availabe right now is ready";
    } else {
        statusBadge.textContent = "system is available for work anytime";
        statusBtn.textContent = "set status to busy please try another-time";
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