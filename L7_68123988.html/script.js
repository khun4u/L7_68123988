AOS.init({
  duration: 1200,
  once: true
});

window.addEventListener("scroll", function() {
  let nav = document.getElementById("mainNav");
  nav.classList.toggle("navbar-scrolled", window.scrollY > 50);
});

function playVideo() {
  document.getElementById("bgVideo").play();
}

function pauseVideo() {
  document.getElementById("bgVideo").pause();
}

document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = fname.value.trim();
  let email = femail.value.trim();
  let pass = fpass.value.trim();
  let position = fposition.value;
  let gender = document.querySelector("input[name='gender']:checked");

  if (!name || !email || !pass || !position || !gender) {
    Swal.fire({
      icon: "error",
      title: "ข้อมูลไม่ครบ",
      text: "กรุณากรอกข้อมูลให้ครบทุกช่อง"
    });
    return;
  }

  Swal.fire({
    icon: "success",
    title: "ลงทะเบียนสำเร็จ 🎉",
    text: "ยินดีต้อนรับสู่บริษัทของเรา",
    confirmButtonColor: "#3085d6"
  });

  document.getElementById("registerForm").reset();
});

function clearForm() {
  document.getElementById("registerForm").reset();
}