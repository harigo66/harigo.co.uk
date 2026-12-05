/* HRG Consulting: keeps the email address and the CV path out of the page source,
   so simple scraping bots can't harvest them. Visitors see and use both as normal. */
(function () {
  var user = 'hamish.good';
  var domain = ['harigo', 'co', 'uk'].join('.');
  var address = user + String.fromCharCode(64) + domain;

  // Email: every element marked data-email gets the real address.
  // <a data-email>            the link opens the visitor's email app; its label stays as written.
  //                           data-subject="…" sets the subject line (default: Enquiry via harigo.co.uk).
  // <a data-email="text">     the link also shows the address as its text.
  // <span data-email>         the address as plain text.
  document.querySelectorAll('[data-email]').forEach(function (el) {
    if (el.tagName === 'A') {
      var subject = el.getAttribute('data-subject') || 'Enquiry via harigo.co.uk';
      el.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject);
      if (el.getAttribute('data-email') === 'text') el.textContent = address;
    } else {
      el.textContent = address;
    }
  });

  // CV: the file's path is put together only when someone clicks a data-cv link.
  var cvPath = ['files', 'hg-cv-2026.pdf'].join('/');
  document.querySelectorAll('[data-cv]').forEach(function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      var link = document.createElement('a');
      link.href = cvPath;
      link.download = 'Hamish-Good-CV.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  });
})();
