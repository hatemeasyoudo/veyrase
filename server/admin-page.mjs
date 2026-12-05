export const adminPage = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Veyrase — управление магазином</title>
  <link rel="stylesheet" href="/admin.css">
  <script type="module" src="/admin.js"></script>
</head>
<body>
  <header><a class="brand" href="/admin">Veyrase</a><a href="/">Открыть магазин</a></header>
  <main>
    <h1>Управление магазином</h1>
    <nav aria-label="Разделы">
      <button type="button" data-tab="statistics" aria-current="page">Статистика</button>
      <button type="button" data-tab="orders">Заказы</button>
      <button type="button" data-tab="unpaid">Неоплаченные корзины</button>
      <button type="button" data-tab="returns">Возвраты</button>
      <button type="button" data-tab="pricing">Цены</button>
    </nav>
    <p id="notice" role="status" aria-live="polite"></p>
    <section id="statistics">
      <div class="section-title">
        <h2>Воронка продаж</h2>
        <label>Период <select id="period"><option value="7">7 дней</option><option value="30" selected>30 дней</option><option value="90">90 дней</option></select></label>
      </div>
      <div class="metrics">
        <article><span>Посетители</span><strong data-metric="visitors">—</strong></article>
        <article><span>Добавили в корзину</span><strong data-metric="cart">—</strong><small data-metric="cartRate"></small></article>
        <article><span>Купили</span><strong data-metric="purchasers">—</strong><small data-metric="purchaseRate"></small></article>
        <article><span>Заявки на заказ</span><strong data-metric="orders">—</strong><small data-metric="paidOrders"></small></article>
      </div>
      <p class="hint">Посетители считаются по браузерам за выбранный период. Покупка учитывается после подтверждения оплаты. Источники отражают первое посещение сайта. Периоды считаются по UTC.</p>
      <h2>По дням</h2>
      <p class="hint">Даты по UTC. Посетители уникальны внутри дня, поэтому сумма дней может быть больше итога за период. Оплаты показаны в день подтверждения.</p>
      <div class="scroll" tabindex="0" aria-label="Статистика по дням"><table>
        <thead><tr><th>Дата (UTC)</th><th>Посетители</th><th>В корзину</th><th>Заказы</th><th>Оплачено</th></tr></thead>
        <tbody id="daily-rows"></tbody>
      </table></div>
      <h2 class="report-title">География посетителей</h2>
      <p class="hint">Первая определённая страна браузера по IP. VPN может менять страну. Старые посещения без GEO — «Не определено». IP-адреса не сохраняются.</p>
      <div class="scroll" tabindex="0" aria-label="Страны посетителей"><table>
        <thead><tr><th>Страна</th><th>Посетители</th><th>Доля</th></tr></thead>
        <tbody id="country-rows"></tbody>
      </table></div>
      <h2 class="report-title">Источники трафика</h2>
      <div class="scroll" tabindex="0" aria-label="Таблица источников"><table>
        <thead><tr><th>Источник</th><th>Канал</th><th>Кампания</th><th>Посетители</th><th>В корзину</th><th>Купили</th></tr></thead>
        <tbody id="sources"></tbody>
      </table></div>
    </section>
    <section id="pricing" hidden>
      <h2>Цена браслета и доставка</h2>
      <p class="hint">Цены в USD. Доставка взимается один раз за заказ. Для оплаты в USDT итог должен быть в целых долларах. 0 — бесплатная доставка. Новые цены применяются к новым заказам; созданные заказы не меняются.</p>
      <form id="pricing-form" class="pricing-form">
        <label>Браслет, USD<input id="unit-price" type="number" min="0.01" max="10000" step="0.01" required disabled></label>
        <label>Доставка, USD<input id="delivery-fee" type="number" min="0" max="10000" step="0.01" required disabled></label>
        <p id="pricing-total"></p>
        <button id="save-pricing" type="submit" disabled>Сохранить цены</button>
        <p id="pricing-status" role="status" aria-live="polite"></p>
      </form>
    </section>
    <section id="orders" hidden>
      <h2 id="orders-heading">Заказы</h2>
      <p class="hint" id="chain-check" role="status"></p>
      <p class="hint" id="unpaid-hint" hidden>Покупатель отправил контакты и перешёл к оплате. После сообщения об оплате, подтверждения или отмены заказ исчезает из этого списка.</p>
      <div class="scroll" tabindex="0" aria-label="Таблица заказов"><table>
        <thead><tr><th>Заказ</th><th>Клиент</th><th>Доставка</th><th>Товар</th><th>Сумма</th><th>Источник</th><th>Статус и оплата</th></tr></thead>
        <tbody id="order-rows"></tbody>
      </table></div>
      <div class="pager"><button type="button" data-page="-1">Назад</button><button type="button" data-page="1">Далее</button></div>
    </section>
    <section id="returns" hidden>
      <h2>Заявки на возврат</h2>
      <div class="scroll" tabindex="0" aria-label="Таблица возвратов"><table>
        <thead><tr><th>Заявка</th><th>Номер заказа</th><th>Email</th><th>Причина</th><th>Статус</th></tr></thead>
        <tbody id="return-rows"></tbody>
      </table></div>
      <div class="pager"><button type="button" data-page="-1">Назад</button><button type="button" data-page="1">Далее</button></div>
    </section>
  </main>
</body>
</html>`;
