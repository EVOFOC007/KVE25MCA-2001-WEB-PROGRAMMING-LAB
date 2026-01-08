const monthDisplay = document.getElementById('monthDisplay');
const daysContainer = document.getElementById('daysContainer');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');

let date = new Date();

function renderCalendar() {
    daysContainer.innerHTML = ""; // Clear existing cells
    
    const year = date.getFullYear();
    const month = date.getMonth();

    // Set the header
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    monthDisplay.innerText = `${monthNames[month]} ${year}`;

    // Get first day of the month (0 = Sunday, 1 = Monday...)
    const firstDayIndex = new Date(year, month, 1).getDay();
    
    // Get last day of the current month
    const lastDay = new Date(year, month + 1, 0).getDate();

    // 1. Fill empty slots for previous month's overflow
    for (let x = firstDayIndex; x > 0; x--) {
        const div = document.createElement("div");
        div.classList.add("empty");
        daysContainer.appendChild(div);
    }

    // 2. Fill the actual days
    for (let i = 1; i <= lastDay; i++) {
        const div = document.createElement("div");
        div.innerText = i;

        // Highlight today's date
        const today = new Date();
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            div.classList.add("today");
        }

        daysContainer.appendChild(div);
    }
}

// Event Listeners for buttons
prevMonthBtn.addEventListener('click', () => {
    date.setMonth(date.getMonth() - 1);
    renderCalendar();
});

nextMonthBtn.addEventListener('click', () => {
    date.setMonth(date.getMonth() + 1);
    renderCalendar();
});

// Initial Load
renderCalendar();