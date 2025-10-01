// === Load parts ===
fetch('components/navbar.html')
  .then(res => res.text())
  .then(data => document.getElementById('navbar').innerHTML = data);

fetch('components/footer.html')
  .then(res => res.text())
  .then(data => document.getElementById('footer').innerHTML = data);
document.getElementById('catalog-form').addEventListener('submit', function(e) {
    e.preventDefault();
  
    const email = document.getElementById('email').value;
  
    // 👉 For now, just show a success message
    document.getElementById('success-message').style.display = 'block';
  
    console.log('User wants catalog:', email);
  
    // TODO: send email to backend via fetch/AJAX if you have a server
  });
  