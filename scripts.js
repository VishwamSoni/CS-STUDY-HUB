// Subjects and Groups
const subjects = {
  "Group 1": ["CAFM","CLAW","JIGL","SBILL"],
  "Group 2": ["CMSL","ECIPL","TAX LAWS"]
};

function renderSubjects() {
  for (const [group, subs] of Object.entries(subjects)) {
    const container = document.getElementById(group.toLowerCase().replace(" ",""));
    subs.forEach(sub => {
      const path = `./${group.toLowerCase().replace(" ","")}/${sub}/`;
      container.innerHTML += `
        <div>
          <h3>${sub}</h3>
          <ul>
            <li><a href="${path}notes.pdf" target="_blank">Notes</a></li>
            <li><a href="${path}questions.pdf" target="_blank">Question Bank</a></li>
          </ul>
        </div>`;
    });
  }
}
renderSubjects();

// Rotating Motivational Quotes
const quotes = [
  "Success is the sum of small efforts, repeated daily.",
  "Discipline is the bridge between goals and accomplishment.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones."
];

function showQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[randomIndex];
}

// Show a new quote every 5 seconds
showQuote();
setInterval(showQuote, 5000);
