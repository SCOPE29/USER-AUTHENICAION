export function valueCollector() {
  const form = document.getElementById("form");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const userName = document.getElementById("name").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:3500/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName,
        password,
      }),
    });
    const data = await response.json();
    console.log(data);
  });
}

valueCollector();
