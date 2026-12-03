// English storefront copy is also the lookup key. Brand names and identifiers stay literal.
const storeLocale = (() => {
  const ru = {
    "Message us on Instagram or TikTok with the order number above. We’ll confirm payment details": "Напишите нам в Instagram или TikTok и укажите номер заказа выше. В переписке мы согласуем оплату",
    "and the final shipping cost": "и точную стоимость доставки", "Message us on Instagram": "Написать в Instagram", "Open TikTok": "Открыть TikTok",
    "Skip to product": "Перейти к товару",
    "Veyrase — back to the object": "VEYRASE — к началу страницы",
    "Page": "Навигация", "Details": "Детали", "Region": "Регион", "Bag (": "Корзина (",
    "Fig. 01 — Object N° 001": "Рис. 01 — Объект № 001",
    "Hard": "Трудно", "to": "не", "Miss": "заметить",
    "Object": "Объект", "Stone": "Камень", "Cross": "Крест", "Scroll": "Листайте ниже",
    "Static composition": "Статичное изображение", "Light in motion": "Свет в движении",
    "WebGL · still": "Статичное изображение", "WebGL · live": "Свет в движении",
    "Shop bracelet": "Купить браслет", "03 — On wrist": "03 — На запястье", "Motion": "Видео",
    "Fig. 03 — wrist": "Рис. 03 — На запястье", "Fig. 03 — setting": "Рис. 03 — Оправа",
    "Fig. 03 — cross": "Рис. 03 — Крест", "Fig. 03 — clasp": "Рис. 03 — Застёжка",
    "Fig. 03 — worn": "Рис. 03 — На руке", "04 — Details": "04 — Детали",
    "01 Setting": "01 Оправа", "02 Cross": "02 Крест", "03 Clasp": "03 Застёжка", "04 Worn": "04 На руке",
    "Tennis bracelet with a slim cross pendant resting on a chrome thorned branch, black background": "Теннисный браслет с тонким крестом на хромированной ветви с шипами на чёрном фоне",
    "Hand holding a chrome thorned sphere, bracelet with cross on the wrist": "На запястье браслет с крестом, в руке хромированный шар с шипами",
    "Wrist video playback": "Воспроизвести или приостановить видео браслета на руке",
    "Macro: row of round stones in prong settings with the cross pendant": "Крупный план круглых камней в крапановых оправах и подвески-креста",
    "Cross pendant detail": "Подвеска-крест крупным планом", "Close-up of the bracelet clasp and stones": "Застёжка и камни браслета крупным планом",
    "Bracelet worn on a gloved wrist": "Браслет на руке в перчатке", "Detail views": "Фотографии деталей",
    "Row": "Ряд камней", "Single row of round clear stones": "Один ряд круглых прозрачных камней",
    "Setting": "Оправа", "Individual prong settings": "Каждый камень закреплён в отдельной крапановой оправе",
    "Pendant": "Подвеска", "Slim straight cross set with small stones": "Тонкий прямой крест с мелкими камнями",
    "≈ 30 × 17 mm (approximate)": "Около 30 × 17 мм", "≈ 4 mm": "≈ 4 мм", "≈ 30 × 17 mm": "≈ 30 × 17 мм",
    "Link": "Крепление", "Small, discreet jump ring to the bracelet": "Небольшое соединительное кольцо",
    "Clasp": "Застёжка", "As photographed — see detail 03": "См. крупный план на фото 03",
    "Length": "Длина", "20 cm, one size — adjustable ±2 cm at the fastening": "20 см, застёжка позволяет изменить длину на ±2 см",
    "05 — Acquire": "05 — Купить", "Availability": "Наличие", "Available": "В наличии",
    "Adjustable length: 7.1–8.7 in (18–22 cm)": "Регулируемая длина: 18–22 см",
    "Size": "Размер", "20 CM": "20 см", "±2 CM": "±2 см", "Add to bag": "В корзину",
    "Size & fit": "Размер и посадка", "One size: 20 cm. Length adjusts by ±2 cm at the bracelet fastening.": "Длина браслета — 20 см. С помощью застёжки её можно отрегулировать от 18 до 22 см.",
    "Delivery": "Доставка", "Worldwide. 7–10 days. Delivery calculated at checkout.": "Стоимость зависит от страны доставки.",
    "Returns": "Возврат", "Returns require approval. You are responsible for return shipping costs.": "Отправьте заявку на возврат и дождитесь подтверждения. Обратную доставку оплачивает покупатель.",
    "Start a return": "Оформить возврат", "Reason for return": "Причина возврата", "Send return request": "Отправить заявку",
    "Back to top": "В начало страницы", "Social media": "Социальные сети", "Back to object ↑": "К началу ↑",
    "Close": "Закрыть", "Shipping details": "Данные для доставки", "Enter the delivery address and contact details.": "Укажите адрес доставки и контактные данные.",
    "Where can we contact you?": "Где с вами связаться?",
    "Choose Telegram or Instagram": "Выберите Telegram или Instagram",
    "Your username": "Ваш ник в выбранной соцсети",
    "Choose Telegram or Instagram for order updates.": "Выберите Telegram или Instagram для связи по заказу.",
    "Enter your Telegram username, for example @username.": "Введите свой ник в Telegram, например @username.",
    "Enter your Instagram username, for example @username.": "Введите свой ник в Instagram, например @username.",
    "First name": "Имя", "Last name": "Фамилия", "Email": "Электронная почта", "Phone with country code": "Телефон с кодом страны",
    "Country": "Страна", "City": "Город", "State / region (if applicable)": "Область или край (если применимо)",
    "Street and house number": "Улица и номер дома", "Apartment, unit or suite (optional)": "Квартира или офис (необязательно)",
    "Postal code": "Почтовый индекс", "My address has no postal code": "У моего адреса нет почтового индекса",
    "Order number": "Номер заказа", "Total to pay": "К оплате", "Total": "Итого", "Subtotal": "Стоимость товаров",
    "Your bag is empty.": "Корзина пуста.", "Remove": "Убрать", "Quantity": "Количество", "Increase quantity": "Увеличить количество",
    "Decrease quantity": "Уменьшить количество", "Checkout": "Оформить заказ", "Back to bag": "Вернуться в корзину", "View latest order": "Посмотреть последний заказ",
    "Added to bag": "Браслет добавлен в корзину", "Item removed": "Товар удалён из корзины",
    "Loading price…": "Загружаем цену…", "Loading…": "Загрузка…", "Price not set": "Цена пока недоступна", "Free": "Бесплатно",
    "Select region to retry": "Не удалось загрузить цены. Выберите регион ещё раз.",
    "No sizes configured": "Размеры пока недоступны", "Select a size": "Выберите размер",
    "Payment methods": "Способы оплаты", "Payment": "Оплата", "Your order": "Ваш заказ", "Estimated total": "Ориентировочно",
    "Choose your payment method in the next step.": "На следующем шаге выберите способ оплаты.", "Continue to payment": "Перейти к оплате",
    "Choose a payment method. On Revolut, enter the USD total above and include your order number if a note is available.": "Выберите способ оплаты. В Revolut введите указанную выше сумму в долларах и добавьте номер заказа в комментарий, если поле доступно.",
    "Card / Apple Pay / Revolut": "Карта / Apple Pay / Revolut", "Pay with Crypto": "Оплатить криптовалютой",
    "Already paid via Revolut? Confirm here": "Уже оплатили через Revolut? Подтвердите перевод",
    "Name shown on the transfer": "Имя плательщика", "Revolut transfer ID (if available)": "Номер перевода Revolut (если есть)", "I sent the payment": "Подтвердить перевод",
    "USDT network": "Сеть USDT", "Select the network used by your wallet": "Выберите сеть перевода",
    "Ethereum mainnet (ERC-20)": "Основная сеть Ethereum (ERC-20)", "Solana mainnet (SPL)": "Основная сеть Solana (SPL)",
    "Send only USDT on": "Отправляйте только USDT в сети",
    ". Send the exact amount below, with network fees paid separately. The checkout rate is 1 USD = 1 USDT.": ". Отправьте точную сумму ниже, оплатив комиссию сети отдельно. Курс заказа: 1 USD = 1 USDT.",
    "Recipient receives (USDT)": "Сумма к получению (USDT)", "Copy amount": "Скопировать сумму", "Recipient wallet": "Кошелёк получателя", "Copy address": "Скопировать адрес",
    "Transaction ID (hash or signature)": "Идентификатор транзакции (хеш или подпись)", "Submit transfer for review": "Отправить перевод на проверку",
    "USDT is available on whole-dollar orders. Please use Card / Apple Pay / Revolut for this total.": "Оплата в USDT доступна для целых сумм в долларах. Для этого заказа используйте карту, Apple Pay или Revolut.",
    "Report a transfer already sent": "Сообщить об отправленном переводе", "Correct transfer details": "Исправить данные перевода",
    "Checking payment status…": "Проверяем статус оплаты…", "Payment confirmed.": "Оплата подтверждена.",
    "Payment details received. We’ll check the transfer before preparing your order.": "Данные получены. Проверим перевод и начнём готовить заказ.",
    "This order was cancelled.": "Заказ отменён.", "Could not check this order. Go back and try again.": "Не удалось проверить заказ. Вернитесь и попробуйте ещё раз.",
    "Sending…": "Отправляем…", "Preparing your USDT payment…": "Готовим данные для оплаты в USDT…",
    "Amount copied.": "Сумма скопирована.", "Wallet address copied.": "Адрес скопирован.", "Selected. Use your device’s Copy command.": "Текст выделен. Выберите «Копировать».",
    "Submitting transfer…": "Отправляем данные перевода…",
    "Prices have changed. Review the updated total and submit again.": "Цены изменились. Проверьте сумму и оформите заказ ещё раз.",
    "Enter a phone number with its country code.": "Введите номер телефона с кодом страны.",
    "Enter a valid email address.": "Введите корректный адрес электронной почты.",
    "Choose a destination in the selected shipping region.": "Выберите страну в указанном регионе доставки.",
    "Check your bag and try again.": "Проверьте корзину и попробуйте ещё раз.",
    "Unable to load prices. Please try again.": "Не удалось загрузить цены. Попробуйте ещё раз.",
    "Unable to load regional prices.": "Не удалось загрузить цены для вашего региона.",
    "Reload the page and try again.": "Обновите страницу и попробуйте ещё раз.",
    "Enter the transaction ID from the selected network.": "Введите идентификатор перевода в выбранной сети.",
    "Select the transfer network.": "Выберите сеть перевода.", "Open the crypto payment details first.": "Сначала откройте реквизиты для оплаты.",
    "Order not found.": "Заказ не найден.", "Message is too long.": "Сократите текст заявки и отправьте её ещё раз.",
    "Refresh the page before sending a new order.": "Перед оформлением нового заказа обновите страницу.",
    "Refresh the page before sending a new request.": "Перед отправкой новой заявки обновите страницу.",
    "Reload checkout to see the current total.": "Обновите страницу заказа, чтобы увидеть актуальную сумму.",
    "Crypto is currently unavailable. Please use the card option.": "Криптооплата временно недоступна. Выберите оплату картой.",
    "Could not send. Please try again.": "Не удалось отправить данные. Попробуйте ещё раз."
  };
  const labels = [];
  let russian = false;
  function text(source) {
    return russian ? ru[source] ?? source : source;
  }
  function bindPage() {
    // Bind only original shop copy, before any customer data or receipt is rendered.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script,style,noscript')) continue;
      const source = node.data, key = source.trim();
      if (Object.hasOwn(ru, key)) labels.push(() => { node.data = source.replace(key, () => text(key)); });
    }
    for (const element of document.querySelectorAll('[aria-label],[alt]')) {
      for (const attr of ['aria-label', 'alt']) {
        const key = element.getAttribute(attr);
        if (Object.hasOwn(ru, key)) labels.push(() => element.setAttribute(attr, text(key)));
      }
    }
  }
  function select(code) {
    russian = code === 'RU' || code === 'BY';
    document.documentElement.lang = russian ? 'ru' : 'en';
    labels.forEach(update => update());
    document.querySelector('meta[name=description]').content = russian
      ? 'Теннисный браслет VEYRASE с подвеской-крестом.' : 'Single-object jewellery page. Tennis bracelet with cross pendant.';
  }
  function error(message) {
    if (!russian) return message || 'Could not send. Please try again.';
    if (ru[message]) return ru[message];
    if (/^Enter a valid /.test(message)) return 'Проверьте данные в форме и попробуйте ещё раз.';
    return ru['Could not send. Please try again.'];
  }
  return { bindPage, select, text, error };
})();
