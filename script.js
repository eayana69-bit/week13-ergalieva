
// Учебные данные, тенге. Рост выручки — условный сценарий.
const revenue0 = 500000;
const variableCost = 280000;
const otherCost = 70000;
const ads0 = 30000;

let chart = null;

const money = n =>
  Math.round(n).toLocaleString('ru-RU') + ' ₸';

function result(revenue, ads) {
  return revenue - variableCost - otherCost - ads;
}

function showScenario() {
  const ads = Number(document.getElementById('adsInput').value);
  const growth = Number(document.getElementById('growthInput').value);
  const message = document.getElementById('message');

  if (!Number.isFinite(ads) || !Number.isFinite(growth) ||
      ads < 0 || growth < 0 || growth > 100) {
    message.textContent = 'Ошибка: проверьте суммы и процент.';
    return;
  }

  const revenue1 = revenue0 * (1 + growth / 100);
  const baseProfit = result(revenue0, ads0);
  const newProfit = result(revenue1, ads);
  const extraRevenue = Math.max(0, ads - ads0);
const requiredGrowth = extraRevenue / revenue0 * 100;

const breakEven = document.getElementById('breakEven');

if (ads > ads0) {
  breakEven.textContent =
    'Минимальный прирост выручки для окупаемости рекламы: ' +
    money(extraRevenue) + ' (' +
    requiredGrowth.toFixed(2) + '%)';
} else {
  breakEven.textContent =
    'Увеличение рекламного бюджета не требуется.';
}

  document.getElementById('revenue').textContent = money(revenue1);

  document.getElementById('totalCost').textContent =
    money(variableCost + otherCost + ads);

  document.getElementById('profit').textContent = money(newProfit);

  message.textContent = 'Базовый результат: ' + money(baseProfit) +
    '; изменение: ' + money(newProfit - baseProfit);

  if (typeof Chart === 'undefined') {
    message.textContent += ' (Chart.js не загрузился)';
    return;
  }

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById('financeChart'), {
    type: 'bar',
    data: {
      labels: ['Базовый', 'Новый'],
      datasets: [{
        label: 'Финансовый результат (₸)',
        data: [baseProfit, newProfit],
        backgroundColor: ['#5079a4', '#5b997c']
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

document.getElementById('calculateBtn')
  .addEventListener('click', showScenario);

showScenario();
function checkBudget() {
    const budget = Number(
        document.getElementById("adBudget").value
    );

    const expenses = Number(
        document.getElementById("adExpenses").value
    );

    const message = document.getElementById(
        "budgetMessage"
    );

    if (
        !Number.isFinite(budget) ||
        !Number.isFinite(expenses) ||
        budget <= 0 ||
        expenses < 0
    ) {
        message.textContent =
            "Введите корректные значения расходов и бюджета.";
        return;
    }

    const difference = expenses - budget;

    if (difference > 0) {
        message.textContent =
            "Внимание! Превышение бюджета на " +
            difference.toLocaleString("ru-RU") + " ₸";
    } else {
        message.textContent =
            "Бюджет соблюдается. Остаток: " +
            Math.abs(difference).toLocaleString("ru-RU") + " ₸";
    }
}

