document.querySelector("form").addEventListener("submit", async function(e) {
  e.preventDefault();
  const username = document.querySelector("input[placeholder='Username']").value;
  const password = document.querySelector("input[placeholder='Password']").value;

  const res = await fetch("/login", {
    method: "POST",
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ username, password })
  });

  if (res.ok) {
    window.location.href = "chats.html"; // переход на страницу с чатами
  } else {
    alert("Неверный логин или пароль");
  }
});
