/* Real contact form: sends the message to Rahel's email through Web3Forms (free, no server needed).
   1) Go to https://web3forms.com, enter Yemariam655@gmail.com, and get your Access Key by email.
   2) Paste the key below. */
var WEB3FORMS_KEY = 'PASTE_YOUR_ACCESS_KEY_HERE';
var MY_EMAIL = 'Yemariam655@gmail.com';

(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  var status = document.getElementById('formStatus');
  var btn = form.querySelector('button[type="submit"]');
  var fields = [
    { id: 'name', err: 'nameErr', test: function (v) { return v.trim().length >= 2; }, msg: 'Please enter your name (at least 2 letters).' },
    { id: 'email', err: 'emailErr', test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }, msg: 'Please enter a valid email address.' },
    { id: 'message', err: 'messageErr', test: function (v) { return v.trim().length >= 10; }, msg: 'Your message should be at least 10 characters.' }
  ];

  // Capture phase: runs before any older submit handler, so only this one sends.
  document.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    e.preventDefault();
    e.stopImmediatePropagation();

    var ok = true;
    fields.forEach(function (f) {
      var el = document.getElementById(f.id), er = document.getElementById(f.err);
      var good = f.test(el.value);
      el.classList.toggle('bad', !good);
      er.textContent = good ? '' : f.msg;
      if (!good) ok = false;
    });
    if (!ok) { status.textContent = ''; return; }

    // Spam trap: real people leave this hidden box empty.
    if (form.elements.botcheck && form.elements.botcheck.checked) return;

    var name = form.elements.name.value.trim(),
        email = form.elements.email.value.trim(),
        message = form.elements.message.value.trim();

    // Key not set yet: open the visitor's email app with the message ready to send.
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY.indexOf('PASTE_') === 0) {
      location.href = 'mailto:' + MY_EMAIL + '?subject=' + encodeURIComponent('Portfolio message from ' + name) +
        '&body=' + encodeURIComponent(message + '\n\n' + name + '\n' + email);
      status.textContent = 'Opening your email app to send the message...';
      return;
    }

    btn.disabled = true;
    status.textContent = 'Sending...';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: 'New message from your portfolio: ' + name,
        from_name: 'Portfolio website',
        name: name, email: email, message: message
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.success) {
          form.reset();
          status.textContent = 'Thank you, ' + name + '! Your message was sent. I will reply soon.';
        } else { throw new Error(d.message || 'failed'); }
      })
      .catch(function () {
        status.textContent = 'Sorry, the message could not be sent. Please email me directly at ' + MY_EMAIL + '.';
      })
      .then(function () { btn.disabled = false; });
  }, true);
})();
