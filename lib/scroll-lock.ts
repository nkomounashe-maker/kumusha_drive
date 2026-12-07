/** Lock page scroll while a mobile sheet/menu is open (iOS-safe). */
export function lockBodyScroll() {
  const scrollY = window.scrollY;
  document.body.dataset.kdScrollY = String(scrollY);
  document.body.classList.add("kd-scroll-lock");
  document.body.style.top = `-${scrollY}px`;
}

export function unlockBodyScroll() {
  const scrollY = Number(document.body.dataset.kdScrollY || "0");
  document.body.classList.remove("kd-scroll-lock");
  document.body.style.top = "";
  delete document.body.dataset.kdScrollY;
  window.scrollTo(0, scrollY);
}
