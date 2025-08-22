
// Mobile menu toggle
const btn = document.querySelector('.nav-toggle');
const nav = document.getElementById('siteNav');

function toggleNav(){
  const open = nav.style.display === 'flex';
  nav.style.display = open ? 'none' : 'flex';
  btn.setAttribute('aria-expanded', String(!open));
}
btn?.addEventListener('click', toggleNav);
nav?.addEventListener('click', e=>{
  if(e.target.matches('a') && window.innerWidth <= 780){ toggleNav(); }
});

// Optional: confirm before leaving page to contact a doctor
document.querySelectorAll('.icons a').forEach(a=>{
  a.addEventListener('click', e=>{
    // Skip confirmation on phones for tel: links to reduce friction
    if(a.href.startsWith('tel:')) return;
    const ok = confirm('You are about to contact a doctor via ' + (a.classList[1] || 'link') + '. Continue?');
    if(!ok) e.preventDefault();
  });
});


const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

document.addEventListener("DOMContentLoaded", () => {
  if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const mailtoBtn = document.getElementById("mailtoBtn");

  const fields = {
    name: document.getElementById("name"),
    phone: document.getElementById("phone"),
    email: document.getElementById("email"),
    subject: document.getElementById("subject"),
    department: document.getElementById("department"),
    message: document.getElementById("message"),
    consent: document.getElementById("consent"),
  };

  const errors = {
    name: document.getElementById("err-name"),
    phone: document.getElementById("err-phone"),
    email: document.getElementById("err-email"),
    subject: document.getElementById("err-subject"),
    department: document.getElementById("err-department"),
    message: document.getElementById("err-message"),
    consent: document.getElementById("err-consent"),
  };

  function setError(key, msg=""){ errors[key].textContent = msg; }

  function validate(){
    let ok = true;

    if (!fields.name.value.trim() || fields.name.value.trim().length < 2) {
      setError("name","Please enter your name."); ok = false;
    } else setError("name");

    if (!fields.email.validity.valid) {
      setError("email","Enter a valid email."); ok = false;
    } else setError("email");

    if (fields.phone.value && !new RegExp(fields.phone.pattern).test(fields.phone.value)) {
      setError("phone","Enter a valid phone number."); ok = false;
    } else setError("phone");

    if (!fields.subject.value.trim() || fields.subject.value.trim().length < 3) {
      setError("subject","Please enter a subject."); ok = false;
    } else setError("subject");

    if (!fields.department.value) {
      setError("department","Select a department."); ok = false;
    } else setError("department");

    if (!fields.message.value.trim() || fields.message.value.trim().length < 10) {
      setError("message","Please write a message (10+ chars)."); ok = false;
    } else setError("message");

    if (!fields.consent.checked) {
      setError("consent","Please agree to be contacted."); ok = false;
    } else setError("consent");

    return ok;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) return;

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";

    const params = {
      name: fields.name.value.trim(),
      phone: fields.phone.value.trim(),
      email: fields.email.value.trim(),
      subject: fields.subject.value.trim(),
      department: fields.department.value,
      message: fields.message.value.trim(),
      submitted_at: new Date().toLocaleString(),
    };

    try {
      if (!window.emailjs || EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
        throw new Error("EmailJS not configured yet.");
      }
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params);
      alert("Thank you! Your message has been sent.");
      form.reset();
    } catch (err) {
      console.error(err);
      alert("We could not send automatically. You can use your email app instead (button below).");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });

  // Mailto fallback
  mailtoBtn.addEventListener("click", () => {
    const to = "hospital@gmail.com"; // change to your address
    const subject = encodeURIComponent(`[Contact] ${fields.subject.value || "General Inquiry"}`);
    const body = encodeURIComponent(
      [
        `Name: ${fields.name.value || ""}`,
        `Email: ${fields.email.value || ""}`,
        `Phone: ${fields.phone.value || ""}`,
        `Department: ${fields.department.value || ""}`,
        "",
        "Message:",
        fields.message.value || "",
        "",
        `Submitted at: ${new Date().toLocaleString()}`
      ].join("\n")
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
});


