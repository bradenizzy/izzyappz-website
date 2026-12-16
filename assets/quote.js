(() => {
  const form = document.getElementById('quote-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const body = [
      'Name: ' + values.get('name').trim(),
      'Reply email: ' + values.get('email').trim(),
      'Platform: ' + values.get('platform'),
      '',
      'Project:',
      values.get('project').trim().replace(/\r?\n/g, '\r\n'),
    ].join('\r\n');
    window.location.href = 'mailto:support@izzyappz.com?subject=' +
      encodeURIComponent('Mobile app development quote') + '&body=' + encodeURIComponent(body);
  });

  form.hidden = false;
})();
