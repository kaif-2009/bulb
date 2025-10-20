 const bulb = document.getElementById('bulb');
    const btn = document.getElementById('switch');
    let isOn = false;

    btn.addEventListener('click', () => {
      isOn = !isOn;
      if (isOn) {
        bulb.classList.add('on');
        btn.textContent = 'Turn Off';
      } else {
        bulb.classList.remove('on');
        btn.textContent = 'Turn On';
      }
    });