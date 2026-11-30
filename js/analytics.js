if (location.hostname === 'cellardoorhospitality.co.uk') {
  const preferenceKey = 'cellar-door-website-analytics';
  const preferences = document.querySelector('#analytics-preferences');
  let enabled = false;
  let canSavePreference = false;

  try {
    enabled = localStorage.getItem(preferenceKey) !== 'off';
    canSavePreference = true;
  } catch {
    // Leave analytics off when browser storage is unavailable.
  }

  if (preferences) {
    const control = preferences.querySelector('input');
    const status = preferences.querySelector('[role=status]');
    control.checked = enabled;
    control.disabled = !canSavePreference;
    status.textContent = canSavePreference
      ? `Website analytics are ${enabled ? 'on' : 'off'} on this device.`
      : 'Website analytics are off because this browser has disabled site storage.';
    preferences.hidden = false;

    control.addEventListener('change', () => {
      try {
        localStorage.setItem(preferenceKey, control.checked ? 'on' : 'off');
        enabled = control.checked;
        status.textContent = `Website analytics are ${enabled ? 'on' : 'off'} on this device.`;
      } catch {
        control.checked = enabled;
        status.textContent = 'This browser could not save your analytics preference.';
      }
    });
  } else if (enabled) {
    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.dataset.cfBeacon = JSON.stringify({ token: '8e9e4b097ae74ac4bfc2b1ca9e7e9806' });
    document.body.append(beacon);
  }
}
