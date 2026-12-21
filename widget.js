// widget.js — чат-виджет ИИ-официанта WaitLess
// Подключается на странице вместе с widget.css и вызывает
// netlify/functions/chat.js для получения ответов от Gemini.

(function () {
  // Фото блюд из меню
  var PHOTOS = {
    "d0": {
      "name": "Итальянский завтрак",
      "src": "/d0.jpg"
    },
    "d1": {
      "name": "Детский завтрак",
      "src": "/d1.jpg"
    },
    "d2": {
      "name": "Здоровый завтрак new",
      "src": "/d2.jpg"
    },
    "d3": {
      "name": "Американский завтрак",
      "src": "/d3.jpg"
    },
    "d6": {
      "name": "Wow! Гречка с пармезаном и курицей",
      "src": "/d6.jpg"
    },
    "d7": {
      "name": "Завтрак №5",
      "src": "/d7.jpg"
    },
    "d8": {
      "name": "Английский завтрак",
      "src": "/d8.jpg"
    },
    "d9": {
      "name": "Фирменный завтрак",
      "src": "/d9.jpg"
    },
    "d11": {
      "name": "Экспресс-завтрак",
      "src": "/d11.jpg"
    },
    "d12": {
      "name": "Драники с яйцом пашот",
      "src": "/d12.jpg"
    },
    "d13": {
      "name": "Деревенская яичница",
      "src": "/d13.jpg"
    },
    "d14": {
      "name": "Омлет",
      "src": "/d14.jpg"
    },
    "d15": {
      "name": "Авторская шакшука",
      "src": "/d15.jpg"
    },
    "d16": {
      "name": "Каша овсяная",
      "src": "/d16.jpg"
    },
    "d18": {
      "name": "Каша рисовая",
      "src": "/d18.jpg"
    },
    "d19": {
      "name": "Блины с творогом",
      "src": "/d19.jpg"
    },
    "d20": {
      "name": "Блины с курицей и грибами",
      "src": "/d20.jpg"
    },
    "d21": {
      "name": "Блины с ветчиной и сыром",
      "src": "/d21.jpg"
    },
    "d23": {
      "name": "Сырники с вареной сгущенкой",
      "src": "/d23.jpg"
    },
    "d24": {
      "name": "Сырники со сметаной и малиной",
      "src": "/d24.jpg"
    },
    "d25": {
      "name": "Бургер-скрэмбл с ветчиной",
      "src": "/d25.jpg"
    },
    "d27": {
      "name": "Цезарь с креветками",
      "src": "/d27.jpg"
    },
    "d28": {
      "name": "Цезарь с курицей",
      "src": "/d28.jpg"
    },
    "d29": {
      "name": "Салат Малибу",
      "src": "/d29.jpg"
    },
    "d30": {
      "name": "Салат с хрустящими баклажанами",
      "src": "/d30.jpg"
    },
    "d31": {
      "name": "Боул с цыпленком",
      "src": "/d31.jpg"
    },
    "d32": {
      "name": "Боул с индейкой",
      "src": "/d32.jpg"
    },
    "d33": {
      "name": "Боул с креветками",
      "src": "/d33.jpg"
    },
    "d34": {
      "name": "Суп с фрикадельками",
      "src": "/d34.jpg"
    },
    "d35": {
      "name": "Борщ",
      "src": "/d35.jpg"
    },
    "d36": {
      "name": "Крем-суп чечевичный",
      "src": "/d36.jpg"
    },
    "d37": {
      "name": "Бутерброд с вареной колбасой",
      "src": "/d37.jpg"
    },
    "d38": {
      "name": "Клаб сэндвич с ветчиной и картофелем фри",
      "src": "/d38.jpg"
    },
    "d40": {
      "name": "Гречка гарнир",
      "src": "/d40.jpg"
    },
    "d41": {
      "name": "Рис гарнир",
      "src": "/d41.jpg"
    },
    "d42": {
      "name": "Картофельное пюре",
      "src": "/d42.jpg"
    },
    "d43": {
      "name": "Картофель фри",
      "src": "/d43.jpg"
    },
    "d44": {
      "name": "Пюре с куриной котлетой",
      "src": "/d44.jpg"
    },
    "d45": {
      "name": "Пельмешки разноцветные",
      "src": "/d45.jpg"
    },
    "d46": {
      "name": "Бургер детский куриный",
      "src": "/d46.jpg"
    },
    "d47": {
      "name": "Наггетсы",
      "src": "/d47.jpg"
    },
    "d50": {
      "name": "Детский бокс",
      "src": "/d50.jpg"
    },
    "d51": {
      "name": "Цветные макароны с котлетой",
      "src": "/d51.jpg"
    },
    "d52": {
      "name": "Макароны с сосисками",
      "src": "/d52.jpg"
    },
    "d53": {
      "name": "Мак энд чиз с сосисками",
      "src": "/d53.jpg"
    },
    "d54": {
      "name": "Паста с грибами",
      "src": "/d54.jpg"
    },
    "d55": {
      "name": "Паста с креветками",
      "src": "/d55.jpg"
    },
    "d56": {
      "name": "Детский обед",
      "src": "/d56.jpg"
    },
    "d57": {
      "name": "Wow фрикадельки BBQ",
      "src": "/d57.jpg"
    },
    "d58": {
      "name": "Wow фрикадельки с грибами",
      "src": "/d58.jpg"
    },
    "d59": {
      "name": "Wow фрикадельки терияки",
      "src": "/d59.jpg"
    },
    "d60": {
      "name": "Wow фрикадельки томатные",
      "src": "/d60.jpg"
    },
    "d61": {
      "name": "Картофель по-деревенски",
      "src": "/d61.jpg"
    },
    "d62": {
      "name": "Хрустящий цыпленок",
      "src": "/d62.jpg"
    },
    "d63": {
      "name": "Бефстроганов с пюре",
      "src": "/d63.jpg"
    },
    "d64": {
      "name": "Азиатская лапша с курицей",
      "src": "/d64.jpg"
    },
    "d65": {
      "name": "Макароны по-флотски с томленой говядиной",
      "src": "/d65.jpg"
    },
    "d66": {
      "name": "Лосось с пюре",
      "src": "/d66.jpg"
    },
    "d67": {
      "name": "Куриные котлеты с картофельным пюре",
      "src": "/d67.jpg"
    },
    "d69": {
      "name": "Куриное филе с рисом и соусом",
      "src": "/d69.jpg"
    },
    "d70": {
      "name": "Чизбургер фирменный",
      "src": "/d70.jpg"
    },
    "d71": {
      "name": "Бургер с курицей и грибами",
      "src": "/d71.jpg"
    },
    "d72": {
      "name": "Пельмени с курицей",
      "src": "/d72.jpg"
    },
    "d73": {
      "name": "Вареники с творогом и вишней",
      "src": "/d73.jpg"
    },
    "d74": {
      "name": "Вареники с картофелем",
      "src": "/d74.jpg"
    },
    "d75": {
      "name": "Карбонара",
      "src": "/d75.jpg"
    },
    "d77": {
      "name": "Орзо с лососем",
      "src": "/d77.jpg"
    },
    "d78": {
      "name": "Орзо с митболами в соусе маринара",
      "src": "/d78.jpg"
    },
    "d79": {
      "name": "Булочка с маком",
      "src": "/d79.jpg"
    },
    "d80": {
      "name": "Круассан со сгущенкой",
      "src": "/d80.jpg"
    },
    "d81": {
      "name": "Круассан фисташковый",
      "src": "/d81.jpg"
    },
    "d82": {
      "name": "Круассан Орео",
      "src": "/d82.jpg"
    },
    "d83": {
      "name": "Круассан с шоколадом",
      "src": "/d83.jpg"
    },
    "d84": {
      "name": "Круассан Нутелла с бананом",
      "src": "/d84.jpg"
    },
    "d85": {
      "name": "Круассан клубника со сливками",
      "src": "/d85.jpg"
    },
    "d86": {
      "name": "Круассан миндальный",
      "src": "/d86.jpg"
    },
    "d87": {
      "name": "Кото-пудинг",
      "src": "/d87.jpg"
    },
    "d88": {
      "name": "Хомо-пудинг",
      "src": "/d88.jpg"
    },
    "d89": {
      "name": "Медовый торт",
      "src": "/d89.jpg"
    },
    "d90": {
      "name": "Чизкейк Вишня в шоколаде",
      "src": "/d90.jpg"
    },
    "d92": {
      "name": "Латте фирменный",
      "src": "/d92.jpg"
    },
    "d93": {
      "name": "Тирамису капучино",
      "src": "/d93.jpg"
    },
    "d94": {
      "name": "Капучино с протеином",
      "src": "/d94.jpg"
    },
    "d95": {
      "name": "Капучино мандариновый с блестками",
      "src": "/d95.jpg"
    },
    "d96": {
      "name": "Американо 0,3 л",
      "src": "/d96.jpg"
    },
    "d97": {
      "name": "Эспрессо 30 мл",
      "src": "/d97.jpg"
    },
    "d98": {
      "name": "Капучино 250 мл",
      "src": "/d98.jpg"
    },
    "d99": {
      "name": "Латте 480 мл",
      "src": "/d99.jpg"
    },
    "d100": {
      "name": "Раф 360 мл",
      "src": "/d100.jpg"
    },
    "d101": {
      "name": "Раф 480 мл",
      "src": "/d101.jpg"
    },
    "d102": {
      "name": "Флэт-уайт 250 мл",
      "src": "/d102.jpg"
    },
    "d103": {
      "name": "Чай малина-барбарис 0,4 л",
      "src": "/d103.jpg"
    },
    "d104": {
      "name": "Классический черный чай",
      "src": "/d104.jpg"
    },
    "d105": {
      "name": "Классический чай, чайник",
      "src": "/d105.jpg"
    },
    "d106": {
      "name": "Зеленый чай 0,3 л",
      "src": "/d106.jpg"
    },
    "d107": {
      "name": "Зеленый чай, чайник",
      "src": "/d107.jpg"
    },
    "d108": {
      "name": "Чай по-казахски 0,3 л",
      "src": "/d108.jpg"
    },
    "d109": {
      "name": "Чай по-казахски, чайник",
      "src": "/d109.jpg"
    },
    "d111": {
      "name": "Облепиховый чай 0,4 л",
      "src": "/d111.jpg"
    },
    "d112": {
      "name": "Облепиховый чайник",
      "src": "/d112.jpg"
    },
    "d113": {
      "name": "Чай с лимоном, чайник",
      "src": "/d113.jpg"
    },
    "d114": {
      "name": "Смородиновый чайник",
      "src": "/d114.jpg"
    },
    "d115": {
      "name": "Малиновый чай 0,4 л",
      "src": "/d115.jpg"
    },
    "d116": {
      "name": "Малиновый чайник",
      "src": "/d116.jpg"
    },
    "d117": {
      "name": "Солнечный чай 0,4 л",
      "src": "/d117.jpg"
    },
    "d118": {
      "name": "Солнечный чайник",
      "src": "/d118.jpg"
    },
    "d119": {
      "name": "Ташкентский чай 0,4 л",
      "src": "/d119.jpg"
    },
    "d120": {
      "name": "Ташкентский чайник",
      "src": "/d120.jpg"
    },
    "d121": {
      "name": "Глинтвейн 480 мл",
      "src": "/d121.jpg"
    },
    "d122": {
      "name": "Облепиховый лимонад 0,4 л",
      "src": "/d122.jpg"
    },
    "d123": {
      "name": "Облепиховый лимонад 1 л",
      "src": "/d123.jpg"
    },
    "d124": {
      "name": "Мохито 1 л",
      "src": "/d124.jpg"
    },
    "d125": {
      "name": "Молочный коктейль классический 0,4 л",
      "src": "/d125.jpg"
    },
    "d126": {
      "name": "Молочный коктейль банан 0,4 л",
      "src": "/d126.jpg"
    },
    "d127": {
      "name": "Апельсиновый фреш 0,2 л",
      "src": "/d127.jpg"
    },
    "d128": {
      "name": "Bumble 0,4 л",
      "src": "/d128.jpg"
    },
    "d129": {
      "name": "Fanta 0,5 л",
      "src": "/d129.jpg"
    },
    "d130": {
      "name": "Сок Da-Da яблоко",
      "src": "/d130.jpg"
    },
    "d131": {
      "name": "Coca-Cola 0,5 л",
      "src": "/d131.jpg"
    },
    "d132": {
      "name": "Sprite 0,5 л",
      "src": "/d132.jpg"
    },
    "d133": {
      "name": "Боржоми",
      "src": "/d133.jpg"
    }
  };
  var TAG = /\[фото:\s*([a-z0-9_-]+)\s*\]/gi;

  function init() {
    var btn = document.getElementById('chat-with-waiter');
    if (!btn) return;

    var history = [];

    var win = document.createElement('div');
    win.id = 'waitless-chat-window';
    win.innerHTML =
      '<div class="wl-chat-header">' +
        '<span>ИИ-официант</span>' +
        '<button type="button" aria-label="Закрыть чат">&times;</button>' +
      '</div>' +
      '<div class="wl-chat-messages"></div>' +
      '<div class="wl-chat-input-row">' +
        '<input type="text" placeholder="Напишите сообщение…" autocomplete="off">' +
        '<button type="button">Отправить</button>' +
      '</div>';
    document.body.appendChild(win);

    var messagesEl = win.querySelector('.wl-chat-messages');
    var closeBtn = win.querySelector('.wl-chat-header button');
    var input = win.querySelector('.wl-chat-input-row input');
    var sendBtn = win.querySelector('.wl-chat-input-row button');

    function scrollDown() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function addPhoto(msg, dish) {
      var figure = document.createElement('figure');
      figure.style.margin = '8px 0 0';
      var img = document.createElement('img');
      img.alt = dish.name;
      img.style.cssText = 'display:block;width:100%;max-width:220px;border-radius:12px';
      img.onload = scrollDown;
      img.onerror = function () { figure.remove(); };
      img.src = dish.src;
      var caption = document.createElement('figcaption');
      caption.textContent = dish.name;
      figure.appendChild(img);
      figure.appendChild(caption);
      msg.appendChild(figure);
    }

    function addMessage(role, text) {
      var msg = document.createElement('div');
      msg.className = 'wl-msg ' + (role === 'user' ? 'wl-msg-user' : 'wl-msg-assistant');
      var codes = [];
      if (role === 'assistant') {
        text = text.replace(TAG, function (_, code) {
          code = code.toLowerCase();
          if (codes.indexOf(code) === -1) codes.push(code);
          return '';
        }).trim();
      }
      msg.textContent = text;
      codes.forEach(function (code) {
        if (Object.prototype.hasOwnProperty.call(PHOTOS, code)) addPhoto(msg, PHOTOS[code]);
      });
      messagesEl.appendChild(msg);
      scrollDown();
      return msg;
    }

    var greeted = false;

    function openWindow() {
      win.classList.add('wl-open');
      input.focus();
      if (!greeted) {
        greeted = true;
        addMessage('assistant', 'Здравствуйте! 😊 Что бы вы хотели сегодня — чашечку кофе, позавтракать у нас, или показать вам сегодняшние спешлы и скидки?');
      }
    }

    function closeWindow() {
      win.classList.remove('wl-open');
    }

    function sendMessage() {
      var text = input.value.trim();
      if (!text || sendBtn.disabled) return;
      input.value = '';
      history.push({ role: 'user', text: text });
      addMessage('user', text);

      var typing = addMessage('assistant', 'Печатает…');
      typing.classList.add('wl-typing');
      sendBtn.disabled = true;

      fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          typing.remove();
          if (!result.ok) {
            addMessage('assistant', result.data.error || 'Не получилось получить ответ. Попробуйте ещё раз.');
            return;
          }
          history.push({ role: 'assistant', text: result.data.reply });
          addMessage('assistant', result.data.reply);
        })
        .catch(function () {
          typing.remove();
          addMessage('assistant', 'Ошибка соединения. Попробуйте ещё раз.');
        })
        .finally(function () {
          sendBtn.disabled = false;
        });
    }

    btn.addEventListener('click', openWindow);
    closeBtn.addEventListener('click', closeWindow);
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendMessage();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
