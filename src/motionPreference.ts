export type MotionPreference = "system" | "full" | "reduced";

const changeEvent = "mam-motion-change";
const systemPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

export function getMotionPreference(): MotionPreference {
  const value = document.documentElement.dataset.motionPreference;
  return value === "full" || value === "reduced" ? value : "system";
}

export function isMotionReduced() {
  const preference = getMotionPreference();
  return preference === "reduced" ||
    (preference === "system" && systemPreference.matches);
}

function applyMotionPreference() {
  document.documentElement.dataset.motion = isMotionReduced() ? "reduced" : "full";
}

export function setMotionPreference(preference: MotionPreference) {
  document.documentElement.dataset.motionPreference = preference;
  applyMotionPreference();
  try {
    localStorage.setItem("mam-motion", preference);
  } catch {
    // The control still works when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeToMotion(callback: () => void) {
  const onSystemChange = () => {
    applyMotionPreference();
    callback();
  };
  const onStorageChange = (event: StorageEvent) => {
    if (event.key !== "mam-motion") return;
    const value = event.newValue;
    document.documentElement.dataset.motionPreference =
      value === "full" || value === "reduced" ? value : "system";
    applyMotionPreference();
    callback();
  };
  window.addEventListener(changeEvent, callback);
  window.addEventListener("storage", onStorageChange);
  systemPreference.addEventListener("change", onSystemChange);
  return () => {
    window.removeEventListener(changeEvent, callback);
    window.removeEventListener("storage", onStorageChange);
    systemPreference.removeEventListener("change", onSystemChange);
  };
}
