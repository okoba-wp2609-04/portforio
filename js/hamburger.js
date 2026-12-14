// ===== ハンバーガーメニュー =====

const hamburger = document.querySelector('#hamburger');
const hamburgerIcon = document.querySelector('#hamburgerIcon');

hamburgerIcon.addEventListener('click', () => {
  hamburger.classList.add('is-open');
});


  const cancelBtn = document.querySelector('#cancel');

  cancelBtn.addEventListener('click', () => {
  hamburger.classList.remove('is-open');

  // // ボタンの見た目（三本線と×）は、CSS が aria-expanded の値を見て切り替えている
  // if (drawer.classList.contains('is-open')) {
  //   drawerButton.setAttribute('aria-expanded', 'true');
  // } else {
  //   drawerButton.setAttribute('aria-expanded', 'false');
  // }
});
