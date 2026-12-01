const ANAMNESIS_KEY = "anamnesis_records_v1";
const form = document.getElementById("anamnesis-form");
const hasAllergy = document.getElementById("has-allergy");
const allergyBox = document.getElementById("allergy-box");
const usesMeds = document.getElementById("uses-meds");
const medsBox = document.getElementById("meds-box");
const summary = document.getElementById("summary");
const printBtn = document.getElementById("print-btn");

function syncConditionalFields() {
  allergyBox.classList.toggle("hidden", !hasAllergy.checked);
  medsBox.classList.toggle("hidden", !usesMeds.checked);
}

hasAllergy.addEventListener("change", syncConditionalFields);
usesMeds.addEventListener("change", syncConditionalFields);

printBtn.addEventListener("click", () => {
  window.print();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const record = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name: document.getElementById("patient-name").value.trim(),
    birthDate: document.getElementById("birth-date").value,
    complaint: document.getElementById("complaint").value.trim(),
    hasAllergy: hasAllergy.checked,
    allergyDetails: hasAllergy.checked ? document.getElementById("allergy-details").value.trim() : "",
    usesMeds: usesMeds.checked,
    medsDetails: usesMeds.checked ? document.getElementById("meds-details").value.trim() : "",
    consent: document.getElementById("consent").checked
  };

  const records = JSON.parse(localStorage.getItem(ANAMNESIS_KEY) || "[]");
  records.push(record);
  localStorage.setItem(ANAMNESIS_KEY, JSON.stringify(records));

  summary.textContent = `Ficha salva com sucesso para ${record.name} (${records.length} registro(s) no navegador).`;
});