export default function useNotifications() {
  function showSuccess(msg) { console.log("SUCCESS:", msg); alert(msg); }
  function showError(msg) { console.error("ERROR:", msg); alert("Error: " + msg); }
  function showInfo(msg) { console.info("INFO:", msg); /* lightweight */ alert(msg); }

  return { showSuccess, showError, showInfo };
}
