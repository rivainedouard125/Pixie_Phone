export const ESTIMATE_EVENT = 'pixie-estimate';

export function requestEstimate(category) {
  window.dispatchEvent(
    new CustomEvent(ESTIMATE_EVENT, { detail: { category } }),
  );
  const target = document.getElementById('tarifs');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
