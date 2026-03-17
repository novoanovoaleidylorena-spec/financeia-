window.onload = () => {
  income.value = localStorage.getItem("income") || "";
  expenses.value = localStorage.getItem("expenses") || "";
};

function calculate() {

  let incomeVal = +income.value;
  let expensesVal = +expenses.value;
  let goalVal = +goal.value;
  let inflationVal = +inflation.value / 100;
  let rateAnnual = +investment.value;

  let savings = incomeVal - expensesVal;

  if (savings <= 0) {
    months.innerText = "No puedes ahorrar.";
    return;
  }

  localStorage.setItem("income", incomeVal);
  localStorage.setItem("expenses", expensesVal);

  let adjustedGoal = goalVal * (1 + inflationVal);

  let rate = rateAnnual / 12;
  let total = 0;
  let monthsCount = 0;
  let history = [];
  let monthlyPlan = [];

  while (total < adjustedGoal) {
    total = total * (1 + rate) + savings;
    monthsCount++;

    history.push(total);

    // PLAN MENSUAL
    monthlyPlan.push({
      mes: monthsCount,
      ahorro: savings,
      acumulado: Math.floor(total)
    });
  }

  months.innerText = `Meta en ${monthsCount} meses`;

  // IA AVANZADA
  let percent = savings / incomeVal;
  let advice = "";

  if (percent < 0.1) advice = "Riesgo financiero alto.";
  else if (percent < 0.2) advice = "Mejora tu ahorro.";
  else if (percent < 0.4) advice = "Buen camino.";
  else advice = "Nivel experto.";

  aiAdvice.innerText = advice;

  // OBJETIVOS
  let corto = savings * 3;
  let medio = savings * 6;
  let largo = goalVal;

  planDetails.innerHTML = `
    <h3>Plan inteligente</h3>
    <p>Corto plazo: $${corto.toLocaleString()}</p>
    <p>Mediano plazo: $${medio.toLocaleString()}</p>
    <p>Largo plazo: $${largo.toLocaleString()}</p>
  `;

  animateCounter(total);

  new Chart(chart, {
    type: 'line',
    data: {
      labels: history.map((_, i) => i + 1),
      datasets: [{ label: 'Dinero', data: history }]
    }
  });

  window.generatedPlan = {
    incomeVal,
    expensesVal,
    savings,
    goalVal,
    monthsCount,
    advice,
    monthlyPlan
  };
}

// CONTADOR
function animateCounter(finalValue) {
  let start = 0;
  let step = finalValue / 100;

  let interval = setInterval(() => {
    start += step;
    if (start >= finalValue) {
      start = finalValue;
      clearInterval(interval);
    }
    counter.innerText = "$" + Math.floor(start).toLocaleString("es-CO");
  }, 20);
}

// PDF PROFESIONAL
function downloadPDF() {

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  let data = window.generatedPlan;

  doc.setFontSize(16);
  doc.text("PLAN FINANCIERO IA", 10, 10);

  doc.setFontSize(12);
  doc.text(`Ingresos: $${data.incomeVal.toLocaleString()}`, 10, 30);
  doc.text(`Gastos: $${data.expensesVal.toLocaleString()}`, 10, 40);
  doc.text(`Ahorro: $${data.savings.toLocaleString()}`, 10, 50);
  doc.text(`Meta: $${data.goalVal.toLocaleString()}`, 10, 60);

  doc.text("Recomendación:", 10, 80);
  doc.text(data.advice, 10, 90);

  doc.text("Plan mensual:", 10, 110);

  let y = 120;

  data.monthlyPlan.forEach(m => {
    doc.text(`Mes ${m.mes}: $${m.acumulado.toLocaleString()}`, 10, y);
    y += 8;
    if (y > 280) {
      doc.addPage();
      y = 20;
    }
  });

  doc.save("plan_financiero_pro.pdf");
}
