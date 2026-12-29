(() => {
  "use strict";

  // ─── RU/EN для сайта ───────────────────────────────────────────────────
  const SITE_EN = {
    "Возможности": "Features",
    "Темы": "Themes",
    "Установка": "Installation",
    "Лицензия": "License",
    "Конфиденциальность": "Privacy",
    "Перевод": "Translation",
    "Разовая покупка за 150 ₽ — навсегда, без подписки.":
      "One-time purchase for 150 ₽ — forever, no subscription.",
    [`<strong>Бесплатно.</strong> Сайты и программы без лимитов, отслеживание медиа, окна, правила и темы по умолчанию, кнопка VexCord в Discord RPC (можно отключить).`]:
      `<strong>Free.</strong> Unlimited sites and apps, media tracking, windows, rules and default themes, the VexCord button in Discord RPC (can be disabled).`,
    [`<strong>VexCord Pro.</strong> Свой текст и ссылка кнопки в Discord RPC, дополнительные темы Spotify и свой CSS, неограниченное число кастомных активностей и пресетов, приоритетная поддержка.`]:
      `<strong>VexCord Pro.</strong> Custom label and URL for the Discord RPC button, additional Spotify themes and custom CSS, unlimited custom activities and presets, priority support.`,
    [`<strong>Активация.</strong> После оплаты вы получите ключ VEX-PRO. Введите его в «Настройках» приложения — проверка работает офлайн, без сервера и интернета.`]:
      `<strong>Activation.</strong> After payment you receive a VEX-PRO key. Enter it in the app's Settings — verification works offline, with no server or internet.`,
    "Работает локально: токены Discord не используются.":
      "Works locally: Discord tokens are never used.",
    "Скачать для Windows": "Download for Windows",
    "🪟 Скачать для Windows": "🪟 Download for Windows",
    "📱 Скачать на Android": "📱 Download for Android",
    "Скачать с GitHub ↗": "Download from GitHub ↗",
    "Как установить": "How to install",
    "Скачать расширение": "Download extension",
    "Скоро в магазинах браузеров": "Coming soon to browser stores",
    "Доступно в Opera Add-ons": "Available on Opera Add-ons",
    "Ссылка появится после публикации в магазине браузера":
      "The link will appear after the browser store publication",
    "Всё, что ты слушаешь<br>и смотришь — в статусе.":
      "Everything you listen to<br>and watch — in your status.",
    [`VexCord собирает воспроизведение из браузера и desktop-плееров, активные сайты и окна программ и отправляет это в Discord Rich Presence. Несколько активностей одновременно, свои правила и темы.`]:
      `VexCord collects playback from your browser and desktop players, active sites and app windows, then sends it to Discord Rich Presence. Multiple activities at once, custom rules and themes.`,
    "САЙТЫ": "SITES",
    "ПРОГРАММЫ": "APPS",
    "АКТИВНОСТЬ": "ACTIVITY",
    "КАСТОМНАЯ АКТИВНОСТЬ": "CUSTOM ACTIVITY",
    "ТЕМЫ": "THEMES",
    "НАСТРОЙКИ": "SETTINGS",
    "СЕЙЧАС ВОСПРОИЗВОДИТСЯ": "NOW PLAYING",
    "ПРЕВЬЮ В DISCORD": "DISCORD PREVIEW",
    "Пауза без исчезновения": "Pause without disappearing",
    "Статус остаётся в Discord, таймер замирает, состояние помечается как пауза.":
      "The status stays in Discord, the timer freezes and the state is marked as paused.",
    "Статические сайты": "Static sites",
    "Заголовок вкладки, домен и фавиконка уходят как активность даже без медиа: «На сайте FunPay — Просмотр лотов».":
      "Tab title, domain and favicon are sent as an activity even without media: “On site FunPay — Viewing lots”.",
    "Окна программ": "App windows",
    "Через WinAPI VexCord видит переднее окно и процесс из списка правил — даже если Windows SMTC молчит.":
      "Via WinAPI, VexCord sees the foreground window and the process from your rules — even when Windows SMTC is silent.",
    "Автозапуск": "Autostart",
    "Запуск вместе с Windows свёрнутым в трей. Включается одной галочкой в настройках.":
      "Starts with Windows minimized to the tray. Enable it with one checkbox in Settings.",
    "Свои правила": "Custom rules",
    "Имя, Details, State, картинка и таймер для каждого сайта или .exe. Всё хранится локально.":
      "Name, Details, State, image and timer for every site or .exe. Everything is stored locally.",
    "Обложки": "Cover art",
    "Ссылки из браузера и поиск в iTunes/Deezer: обложка появляется в статусе автоматически.":
      "Links from the browser and iTunes/Deezer lookup: cover art appears in your status automatically.",
    "Несколько активностей": "Multiple activities",
    "Отдельный Discord Application ID на источник — музыка, видео и сайты видны одновременно.":
      "A separate Discord Application ID per source — music, video and sites are visible at the same time.",
    "Готовые пресеты оформления Spotify и поле своего CSS — применяются прямо из приложения.":
      "Ready-made Spotify theme presets and a custom CSS field — applied right from the app.",
    "Пресеты, которые можно выбрать в разделе «Темы».":
      "Presets you can pick in the “Themes” section.",
    "Тёмный": "Dark",
    "Красный": "Red",
    "Стекло": "Glass",
    "Зелёный": "Green",
    "Кислотный лайм": "Acid lime",
    "Неоновый закат": "Neon sunset",
    "Ледяной циан": "Ice cyan",
    "Аметист": "Amethyst",
    "Скачайте архив для Windows со страницы релизов и распакуйте его в любую папку.":
      "Download the Windows archive from the releases page and extract it into any folder.",
    [`Запустите <code>vexcord.exe</code>. Приложение свернётся в трей; окно открывается двойным кликом по иконке.`]:
      `Run <code>vexcord.exe</code>. The app minimizes to the tray; double-click the icon to open the window.`,
    "При желании создайте приложение в Discord Developer Portal и укажите его Application ID в настройках VexCord.":
      "Optionally create an app in the Discord Developer Portal and enter its Application ID in VexCord settings.",
    "Установите расширение VexCord для Chromium-браузера из магазина расширений и обновите вкладки с медиа.":
      "Install the VexCord extension for a Chromium browser from the extension store and reload tabs with media.",
    [`Архив с приложением не содержит расширения — оно распространяется отдельно через магазины браузеров. <a href="https://github.com/nemo-prog/vexcord/releases" target="_blank" rel="noopener" style="color:var(--accent)">Страница релизов на GitHub ↗</a>`]:
      `The app archive does not include the extension — it is distributed separately through browser stores. <a href="https://github.com/nemo-prog/vexcord/releases" target="_blank" rel="noopener" style="color:var(--accent)">Releases on GitHub ↗</a>`,
    "Страница релизов на GitHub ↗": "Releases on GitHub ↗",
    "Лицензионное соглашение": "License agreement",
    "Используя VexCord, вы принимаете условия ниже.":
      "By using VexCord, you accept the terms below.",
    [`<strong>1. Предмет.</strong> VexCord — бесплатное программное обеспечение для Windows и браузерное расширение, которые отображают локальную активность в Discord Rich Presence. Скачивание и использование разрешены для личных и некоммерческих целей.`]:
      `<strong>1. Subject.</strong> VexCord is free software for Windows and a browser extension that display local activity in Discord Rich Presence. Downloading and use are allowed for personal and non-commercial purposes.`,
    [`<strong>2. Данные.</strong> Приложение работает локально. Учётные данные и токены Discord не запрашиваются и не хранятся. Сведения о воспроизведении передаются на локальный сервер приложения; обложки могут загружаться из внешних источников, а активность отправляется в Discord через локальный IPC.`]:
      `<strong>2. Data.</strong> The app works locally. Discord credentials and tokens are never requested or stored. Playback details go to the app's local server; covers may be loaded from external sources, and activity is sent to Discord via local IPC.`,
    [`<strong>3. Сторонние сервисы.</strong> Работа с Discord, Spotify и браузерами осуществляется через их официальные или локальные интерфейсы. Вы несёте ответственность за соблюдение правил этих сервисов. Название VexCord не связано с компаниями Discord Inc. или Spotify AB.`]:
      `<strong>3. Third-party services.</strong> Discord, Spotify and browsers are used through their official or local interfaces. You are responsible for following their rules. The name VexCord is not affiliated with Discord Inc. or Spotify AB.`,
    [`<strong>4. Ограничения.</strong> Программа предоставляется «как есть». Автор не гарантирует бесперебойную работу и не несёт ответственности за утерю данных, сбои в работе других приложений или изменения в сторонних сервисах, влияющие на статусы.`]:
      `<strong>4. Limitations.</strong> The software is provided “as is”. The author does not guarantee uninterrupted operation and is not liable for data loss, other app failures or changes in third-party services that affect statuses.`,
    [`<strong>5. Распространение.</strong> Запрещено перепродавать программу, выдавать её за свою разработку, а также распространять модифицированные сборки с вредоносным кодом. Упоминание авторства при публикации сборок приветствуется.`]:
      `<strong>5. Distribution.</strong> Reselling the app, claiming it as your own work, or distributing modified builds with malicious code is prohibited. Credit is welcome when publishing builds.`,
    [`<strong>6. Изменения.</strong> Условия могут обновляться вместе с новыми версиями. Продолжение использования после обновления означает согласие с новой редакцией.`]:
      `<strong>6. Changes.</strong> Terms may be updated with new versions. Continued use after an update means acceptance of the new terms.`,
    [`<strong>7. Авторское право.</strong> © 2026 Александр Олин (Nemo). Все права защищены. Исходный код, дизайн, иконки и документация VexCord принадлежат автору. Перепродажа, выдача за свою разработку, удаление уведомлений об авторском праве и распространение модифицированных сборок с вредоносным кодом запрещены.`]:
      `<strong>7. Copyright.</strong> © 2026 Alexander Olin (Nemo). All rights reserved. The source code, design, icons and documentation of VexCord are owned by the author. Reselling, claiming as your own, removing copyright notices and distributing modified builds with malicious code are prohibited.`,
    "© 2026 Александр Олин (Nemo). Все права защищены.": "© 2026 Alexander Olin (Nemo). All rights reserved.",
    "Нужно ли платить или авторизоваться?":
      "Do I need to pay or sign in?",
    "Нет. VexCord работает локально, токены и учётные данные Discord не используются.":
      "No. VexCord works locally; Discord tokens and credentials are not used.",
    "Куда уходят данные?": "Where does the data go?",
    "Сведения о воспроизведении отправляются только на локальный сервер приложения. Наружу идут запросы обложек и активность в Discord через локальный IPC.":
      "Playback details are sent only to the app's local server. Cover requests and Discord activity via local IPC are the only outbound traffic.",
    "Почему активность пропала?": "Why did the activity disappear?",
    "Проверьте, включён ли общий выключатель отправки статуса и правила для источника. Пустой кастомный статус не перекрывает трек.":
      "Check the master status switch and the rules for the source. An empty custom status does not override the track.",
    "Как вернуть оригинальную тему Spotify?":
      "How do I restore the original Spotify theme?",
    "Раздел «Темы» → «Вернуть оригинал». Перед этим VexCord перезапустит Spotify.":
      "“Themes” section → “Restore original”. VexCord will restart Spotify first.",
    [`<a href="privacy.html">Конфиденциальность</a> · <a href="#license">Лицензия</a> · без телеметрии`]:
      `<a href="privacy.html">Privacy</a> · <a href="#license">License</a> · no telemetry`,
    "Политика конфиденциальности": "Privacy policy",
    "VexCord работает локально и не собирает персональные данные.":
      "VexCord runs locally and does not collect personal data.",
    [`<strong>Данные браузера.</strong> Расширение считывает заголовок вкладки, домен, фавиконку и метаданные воспроизведения и отправляет их только на локальный сервер <code>127.0.0.1:49152</code>.`]:
      `<strong>Browser data.</strong> The extension reads the tab title, domain, favicon and playback metadata and sends them only to the local server <code>127.0.0.1:49152</code>.`,
    [`<strong>Discord.</strong> Статус отправляется через локальный IPC Discord с выбранным Application ID. Токены, пароли и учётные данные Discord не запрашиваются и не хранятся.`]:
      `<strong>Discord.</strong> Status is sent via local Discord IPC with the chosen Application ID. Discord tokens, passwords and credentials are never requested or stored.`,
    [`<strong>Обложки.</strong> Для показа обложек приложение может обращаться к публичным источникам iTunes, Deezer и к сервису загрузки обложек. Никакие данные пользователя при этом не передаются.`]:
      `<strong>Covers.</strong> To display cover art, the app may contact public iTunes and Deezer sources and a cover upload service. No user data is transmitted.`,
    [`<strong>Хранилище.</strong> Настройки, правила и локальная история активности хранятся в файлах рядом с исполняемым файлом на вашем компьютере.`]:
      `<strong>Storage.</strong> Settings, rules and local activity history are stored in files next to the executable on your computer.`,
    [`<strong>Аналитика.</strong> В приложении и расширении нет телеметрии и сторонних трекеров.`]:
      `<strong>Analytics.</strong> There is no telemetry or third-party trackers in the app or extension.`,
    [`<strong>Контакт.</strong> Вопросы по конфиденциальности: <a href="https://github.com/nemo-prog/vexcord" style="color:var(--accent)">репозиторий проекта</a>.`]:
      `<strong>Contact.</strong> Privacy questions: <a href="https://github.com/nemo-prog/vexcord" style="color:var(--accent)">project repository</a>.`,
    [`<a href="/#license">Лицензионное соглашение</a> · без телеметрии`]:
      `<a href="/#license">License agreement</a> · no telemetry`,
    "Версии": "Versions",
    "История версий": "Version history",
    "Что изменилось в последних выпусках VexCord.": "What changed in recent VexCord releases.",
    [`<a href="https://github.com/nemo-prog/vexcord/releases" target="_blank" rel="noopener" style="color:var(--accent)">страница релизов на GitHub ↗</a>`]:
      `<a href="https://github.com/nemo-prog/vexcord/releases" target="_blank" rel="noopener" style="color:var(--accent)">releases on GitHub ↗</a>`,
    [`Полные описания выпусков: <a href="https://github.com/nemo-prog/vexcord/releases" target="_blank" rel="noopener" style="color:var(--accent)">страница релизов на GitHub ↗</a>`]:
      `Full release notes: <a href="https://github.com/nemo-prog/vexcord/releases" target="_blank" rel="noopener" style="color:var(--accent)">releases on GitHub ↗</a>`,
    [`<a href="privacy.html">Конфиденциальность</a> · <a href="/#license">Лицензия</a> · без телеметрии`]:
      `<a href="privacy.html">Privacy</a> · <a href="/#license">License</a> · no telemetry`,
    "VexCord — история версий": "VexCord — version history",
    "Публичная оферта": "Public offer",
    "Купить VexCord Pro — 150 ₽": "Buy VexCord Pro — 150 ₽",
    "Купить PRO": "Buy PRO",
    "Поддержка в Discord ↗": "Support on Discord ↗",
    "Поддержка": "Support",
    [`<strong>9. Контакты.</strong> Вопросы по оплате и активации: olinsasa087@gmail.com, <a href="https://discord.com/users/1138767780225761321" target="_blank" rel="noopener" style="color:var(--accent)">поддержка в Discord ↗</a>. Реквизиты Продавца предоставляются по запросу.`]:
      `<strong>9. Contacts.</strong> Payment and activation questions: olinsasa087@gmail.com, <a href="https://discord.com/users/1138767780225761321" target="_blank" rel="noopener" style="color:var(--accent)">support on Discord ↗</a>. Seller details are available on request.`,
    "Договор купли-продажи лицензии VexCord Pro": "License purchase agreement for VexCord Pro",
    [`<strong>1. Термины.</strong> «Продавец» — Александр Олин, контакт: olinsasa087@gmail.com, сайт https://nemo-prog.github.io/vexcord/. «Покупатель» — лицо, совершившее оплату лицензии. «Товар» — неисключительная лицензия на использование программы VexCord Pro версии 1.3 и старше.`]:
      `<strong>1. Terms.</strong> “Seller” means Alexander Olin, contact olinsasa087@gmail.com, site https://nemo-prog.github.io/vexcord/. “Buyer” means the person who paid for the license. “Product” means a non-exclusive license to use VexCord Pro version 1.3 or newer.`,
    [`<strong>2. Предмет.</strong> Продавец передаёт Покупателю ключ активации VEX-PRO, дающий право навсегда использовать функции VexCord Pro в приложении VexCord. Ключ проверяется офлайн, без подключения к серверу Продавца.`]:
      `<strong>2. Subject.</strong> The Seller provides the Buyer with a VEX-PRO activation key granting the right to use VexCord Pro features forever. The key is verified offline, without contacting the Seller's server.`,
    [`<strong>3. Цена и оплата.</strong> Стоимость Товара составляет 150 (сто пятьдесят) рублей за одну лицензию. Оплата производится через платёжную систему Robokassa. Комиссия платёжной системы может взиматься отдельно.`]:
      `<strong>3. Price and payment.</strong> The price is 150 (one hundred fifty) rubles per license. Payment is processed via Robokassa. The payment system fee may be charged separately.`,
    [`<strong>4. Передача ключа.</strong> Ключ направляется Покупателю на адрес электронной почты, указанный при оплате, либо иным согласованным способом в течение 3 (трёх) рабочих дней после поступления оплаты.`]:
      `<strong>4. Delivery.</strong> The key is sent to the Buyer's email specified at payment, or by another agreed method within 3 (three) business days after payment.`,
    [`<strong>5. Права и ограничения.</strong> Лицензия выдаётся для личного использования. Покупатель не вправе перепродавать, публично распространять ключ или передавать его третьим лицам. Отслеживание сайтов и программ в VexCord остаётся бесплатным и неограниченным независимо от наличия лицензии.`]:
      `<strong>5. Rights and limitations.</strong> The license is for personal use. The Buyer may not resell, publicly distribute or transfer the key to third parties. Site and app tracking in VexCord remains free and unlimited regardless of the license.`,
    [`<strong>6. Возврат.</strong> Поскольку Товар является цифровым продуктом и ключ передаётся после оплаты, возврат денежных средств возможен до момента получения ключа. После получения ключа возврат производится в случаях, предусмотренных законодательством РФ. Заявка на возврат направляется на olinsasa087@gmail.com.`]:
      `<strong>6. Refunds.</strong> Since the Product is digital and the key is delivered after payment, refunds are possible before the key is received. After delivery, refunds are governed by Russian law. Refund requests go to olinsasa087@gmail.com.`,
    [`<strong>7. Гарантии.</strong> Продавец гарантирует, что на дату передачи ключ проходит проверку в приложении VexCord. Программа предоставляется «как есть»; подробности — в <a href="/#license">лицензионном соглашении</a>.`]:
      `<strong>7. Warranty.</strong> The Seller warrants that the key passes verification in VexCord on the delivery date. The software is provided “as is”; see the <a href="/#license">license agreement</a>.`,
    [`<strong>8. Срок.</strong> Лицензия действует неограниченное время. Изменение условий оферты размещается на этой странице и не ухудшает права Покупателей, уже приобретших лицензию.`]:
      `<strong>8. Term.</strong> The license is perpetual. Changes to the offer are posted here and do not worsen the rights of Buyers who already acquired a license.`,
    [`<strong>9. Контакты.</strong> Вопросы по оплате и активации: olinsasa087@gmail.com. Реквизиты Продавца предоставляются по запросу.`]:
      `<strong>9. Contacts.</strong> Payment and activation questions: olinsasa087@gmail.com. Seller details are available on request.`,
    [`Акцепт оферты — совершение оплаты. Дата публикации: 2 декабря 2026 г.`]:
      `Acceptance of the offer is the act of payment. Published: December 2, 2026.`,
    "<strong>1.3.72.</strong> Исправления по итогам проверки: восстановлена история версий на сайте; Android — добавлен UI пресетов и синхронизация истории в облако; Desktop — настройка «не сохранять историю» теперь реально отключает запись, уведомления о проблемах заработали, приватность маскирует кастомную картинку правила; упрощён F11 (без смены decorations).": "<strong>1.3.72.</strong> Fixes after review: restored the site changelog; Android — presets UI and history cloud sync; Desktop — history setting now really disables recording, problem notifications work, privacy masks custom rule images; simplified F11.",
    "<strong>1.3.71.</strong> Desktop: настраиваемые глобальные бинды (Pause/Hide/Fullscreen) в Настройках; F11 по умолчанию для fullscreen.": "<strong>1.3.71.</strong> Desktop: configurable global hotkeys (Pause/Hide/Fullscreen) in Settings; F11 by default for fullscreen.",
    "<strong>1.3.70.</strong> Desktop: исправлен F11 (переключение fullscreen без закрытия приложения, со скрытием панели задач/рамки).": "<strong>1.3.70.</strong> Desktop: fixed F11 (fullscreen toggle no longer closes the app; taskbar/frame hidden).",
    "<strong>1.3.69.</strong> Desktop: исправлено закрытие на крестик в fullscreen (корректный выход из fullscreen и сворачивание в трей/закрытие); добавлен F11 для переключения fullscreen.": "<strong>1.3.69.</strong> Desktop: fixed close button in fullscreen (proper exit from fullscreen and minimize to tray/close); added F11 fullscreen toggle.",
    "<strong>1.3.68.</strong> Фиксы: desktop privacy «только приложение» маскирует активность и блокирует загрузку обложек, настройки приватности/истории синхронизируются. Android: CloudSync применяет умные правила и пресеты, small_text отправляется без small_image, обложка не загружается при privacy/стоп-словах, экран Статуса обновляет состояние передачи, добавлен раздел Rich Presence+.": "<strong>1.3.68.</strong> Fixes: Desktop privacy \"app only\" masks activity and blocks cover upload; privacy/history settings sync. Android: cloud sync applies smart rules and presets, small_text is sent without small_image, covers are not uploaded under privacy/stop-words, Status screen refreshes transmission state, Rich Presence+ settings added.",
    "<strong>1.3.67.</strong> Android: исправлен баг, когда при включении ручной активности она не показывалась и блокировала обычные активности — теперь включение кастома автоматически запускает передачу.": "<strong>1.3.67.</strong> Android: fixed a bug where enabling custom activity hid it and blocked normal activities — enabling custom now starts transmission automatically.",
    "<strong>1.3.66.</strong> Android: история/статистика, диагностика, пресеты, Rich Presence+ (кнопка/small image/таймер), экономия батареи, приватность (только приложение/стоп-слова), конфликты синхронизации, умные правила (regex/время/дни/приоритет), плитка Quick Settings. Desktop: поля умных правил и приватности/истории.": "<strong>1.3.66.</strong> Android: history/stats, diagnostics, presets, Rich Presence+ (button/small image/timer), battery saver, privacy (app only/stop-words), sync conflicts, smart rules (regex/time/days/priority), Quick Settings tile. Desktop: smart-rule and privacy/history config fields.",
    "<strong>1.3.65.</strong> Android: смена темы интерфейса теперь только с Pro-лицензией. Сайт: кнопки скачивания всегда подтягивают последний релиз с GitHub, а не зашитую версию.": "<strong>1.3.65.</strong> Android: interface themes are now Pro-only. Site: download buttons always resolve to the latest GitHub release instead of a hardcoded version.",
    "<strong>1.3.64.</strong> Android: понятные инструкции по подключению Discord (шаги на экране Статус, кнопка «Подключить Discord», подробности в Настройках и онбординге); обложки из медиасессии загружаются и отображаются в Discord; проверка обновлений повторяется каждые 10 минут.": "<strong>1.3.64.</strong> Android: clearer Discord connection instructions (steps on Status, \"Connect Discord\" button, details in Settings and onboarding); cover art from media session is uploaded and shown in Discord; update checks repeat every 10 minutes.",
    "<strong>1.3.63.</strong> Android: гайд при первом скачивании — ссылка рядом с кнопкой APK и отдельный раздел guide.html; онбординг первого запуска расширен.": "<strong>1.3.63.</strong> Android: first-download guide — link next to the APK button and a dedicated guide.html section; first-run onboarding expanded.",
    "<strong>1.3.62.</strong> Гайд: добавлена страница пошаговой настройки на сайте (guide.html) и 5-й шаг в онбординге мобильного с рассказом о мульти-аккаунте, cloud sync и автообновлении.": "<strong>1.3.62.</strong> Guide: added a step-by-step setup page (guide.html) and a 5th onboarding step about multi-account, cloud sync and auto-update.",
    "<strong>1.3.61.</strong> Mobile: несколько Discord-аккаунтов с переключением (Gateway), облачная синхронизация Pro, онбординг после обновления, APK скачивается автоматически. Desktop: облачная синхронизация Pro с ручной отправкой/получением и авто-подтягиванием при запуске.": "<strong>1.3.61.</strong> Mobile: multiple Discord accounts with switching (Gateway), Pro cloud sync, onboarding after update, APK auto-download. Desktop: Pro cloud sync with manual send/receive and auto-pull on startup.",
    "<strong>1.3.60.</strong> Mobile: интерфейс приведён к стилю десктопной версии (шапка с активностью и статусами, навигация, вкладки Сайты/Приложения/Темы). Диалог обновления в стиле ПК с автоматической загрузкой APK. Улучшена диагностика подключения.": "<strong>1.3.60.</strong> Mobile: interface restyled to match desktop VexCord (activity/status header, navigation, Sites/Apps/Themes tabs). Desktop-style update dialog with automatic APK download. Improved connection diagnostics.",
    "<strong>1.3.59.</strong> Mobile: добавлена проверка обновлений в приложении — при выходе новой версии показывается диалог со ссылкой на APK.": "<strong>1.3.59.</strong> Mobile: in-app update check — a dialog with an APK link appears when a new version is released.",
    "<strong>1.3.58.</strong> Mobile: добавлен пошаговый онбординг с подсказками по настройке, режимам подключения и PRO. Добавлены базовые приложения для активностей.": "<strong>1.3.58.</strong> Mobile: step-by-step onboarding with setup, connection modes and Pro tips. Added built-in app activities that can be disabled/removed/extended.",
    "<strong>1.3.57.</strong> Mobile: интегрирован Discord Social SDK (Rich Presence без токена и ПК, при установленном и залогиненном Discord на телефоне). Добавлен выбор режима Social SDK / Gateway.": "<strong>1.3.57.</strong> Mobile: Discord Social SDK integrated (Rich Presence without token/PC when Discord is installed and logged in). Social SDK / Gateway mode switch added.",
    "<strong>1.3.56.</strong> Резервные Discord App ID добавлены как fallback. Mobile: режим Discord Social SDK, улучшенная стабильность Gateway (4003/4008), выбор режима в настройках.": "<strong>1.3.56.</strong> Reserve Discord App IDs added as fallbacks. Mobile: Discord Social SDK mode, improved Gateway stability (4003/4008), mode switch in Settings.",
    "<strong>1.3.73.</strong> Worker: устройства/деактивация и force-синхронизация (код подготовлен); Android: UI устройств лицензии, экспорт истории/логов, импорт/экспорт правил, свой HEX-цвет тем, принудительная синхронизация; Desktop: конфликты синхронизации, импорт истории из облака, системные уведомления, новые бинды (пресет/инкогнито/показ), предпросмотр статуса, пресеты в трее, настраиваемый акцент; EN-перевод changelog.": "<strong>1.3.73.</strong> Worker: device list/deactivation and force sync (code prepared); Android: license device UI, history/log export, rules import/export, custom HEX accent, force sync; Desktop: sync conflicts, cloud history import, OS notifications, new hotkeys (preset/incognito/show), presence preview, presets in tray, custom accent; EN changelog translations.",
    "<strong>1.3.74.</strong> Worker развёрнут: список устройств/деактивация, принудительная синхронизация (force/meta) и создание записи авторизации sync при активации; исправлен деплой ES-модуля Worker.": "<strong>1.3.74.</strong> Worker deployed: device list/deactivation, force sync (force/meta), sync auth record created on activation; fixed ES module deployment.",
    "<strong>1.3.75.</strong> Расширение: Volume Master — громкость вкладки до 600%, voice/bass boost, запоминание громкости по сайту, список звучащих вкладок с переключением.": "<strong>1.3.75.</strong> Extension: Volume Master — per-tab volume up to 600%, voice/bass boost, per-site volume memory, audible tabs list with switching.",
    "<strong>1.3.76.</strong> Расширение: слип-таймер с переключателем и выбором 15/30/60/120 минут — по истечении времени останавливает воспроизведение в вкладке; отсчёт виден в попапе и на иконке.": "<strong>1.3.76.</strong> Extension: sleep timer with a toggle and 15/30/60/120 minute choices — stops playback in the tab when time is up; countdown in the popup and on the icon.",
    "<strong>1.3.77.</strong> Расширение: попап разбит на вкладки «Сейчас / Звук / Очистка» — больше не длинная простыня, выбранная вкладка запоминается.": "<strong>1.3.77.</strong> Extension: popup split into Now / Sound / Cleanup tabs — no more one long page; the selected tab is remembered.",
    "<strong>1.3.78.</strong> Расширение: эквалайзер с пресетами и лимитер (600% без хрипа), менеджер громкости по сайтам, «заглушить остальные вкладки», хоткеи (Alt+Shift+↑↓/M/B), медиа-контролы и скорость в попапе, тумблер трансляции для сайта, очистка трекинговых параметров ссылок, скрытие комментариев/рекомендаций YouTube.": "<strong>1.3.78.</strong> Extension: equalizer presets and limiter (600% without clipping), per-site volume manager, mute other tabs, hotkeys (Alt+Shift+↑↓/M/B), media controls and speed in the popup, per-site presence toggle, tracking-free links, hide YouTube comments/recommendations.",
    "<strong>1.3.79.</strong> Расширение: категории SponsorBlock (реклама/самореклама/интро/аутро/финал), статистика заблокированной рекламы, отключение блокировки для сайта, боковая панель вместо попапа.": "<strong>1.3.79.</strong> Extension: SponsorBlock categories (ads/self-promo/intro/outro/filler), blocked-ad statistics, per-site blocking toggle, side panel instead of the popup.",
    "<strong>1.3.80.</strong> Расширение: раздел категорий пропуска подписан нейтрально — «Что пропускать».": "<strong>1.3.80.</strong> Extension: the category section is now labeled neutrally as \"What to skip\".",
    "<strong>1.3.81.</strong> Расширение: исправлен выбор активной вкладки в боковой панели (громкость не применялась), добавлен индикатор «домен · усилено/всего» в карточке громкости.": "<strong>1.3.81.</strong> Extension: fixed active tab detection in the side panel (volume was not applied), added a \"domain · boosted/total\" indicator to the volume card.",
    "<strong>1.3.82.</strong> Расширение: попап не пересобирает список вкладок каждые 1,5 с (дёргание при воспроизведении видео) и не опрашивает /health на каждом тике; медиа больше не заводится в Web Audio на дефолтных настройках.": "<strong>1.3.82.</strong> Extension: the popup no longer rebuilds the tab list every 1.5 s (flicker during video) or polls /health on every tick; media is no longer routed through Web Audio at default settings.",
    "<strong>1.3.83.</strong> Расширение: исправлено скрытие результатов поиска YouTube — ссылка на Shorts больше не прячет общий контейнер с обычными видео.": "<strong>1.3.83.</strong> Extension: fixed YouTube search results being hidden — a Shorts link no longer hides the shared container with regular videos.",
    "<strong>1.3.84.</strong> Расширение: кнопка «Заглушить остальные вкладки» теперь глушит вкладки нативно и работает переключателем — повторное нажатие возвращает звук.": "<strong>1.3.84.</strong> Extension: the \"Mute other tabs\" button now mutes tabs natively and toggles back to restore sound.",
    "<strong>1.3.85.</strong> Мобильное приложение: дизайн для телефона — нижняя навигация вместо бокового меню, шторка «Ещё», крупнее кнопки и шрифты, статус-баннер Discord на главном экране.": "<strong>1.3.85.</strong> Mobile app: phone-first design — bottom navigation instead of the side rail, a \"More\" sheet, larger buttons and type, and a Discord status banner on the main screen.",
    "<strong>1.3.86.</strong> Дизайн-пасс: расширение — крупнее шрифты и кнопки, внутренний скролл вкладок, mute/сброс громкости, перевод эквалайзера, тосты, две колонки в боковой панели; приложение — масштаб интерфейса (Ctrl +/−/0), скрываемые панели (Ctrl+B/I), горячие клавиши разделов 1–6, крупнее элементы; сайт — пропорциональный шрифт для текста, крупнее кегль, мобильная вёрстка, подсветка последней версии.": "<strong>1.3.86.</strong> Design pass: extension — larger fonts and buttons, scrollable tabs, mute/reset volume, translated equalizer, toasts, two-column side panel; app — UI zoom (Ctrl +/−/0), collapsible panels (Ctrl+B/I), section hotkeys 1–6, larger controls; site — proportional body font, larger type, mobile layout, latest changelog entry highlighted.",
    "<strong>1.3.87.</strong> Расширение: исправлена схлопнутая панель вкладок в попапе — внутренний скролл с фиксированной высотой вместо 100vh.": "<strong>1.3.87.</strong> Extension: fixed the collapsed tab panel in the popup — fixed-height inner scroll instead of 100vh.",
    "<strong>1.3.88.</strong> Desktop: исправлен бесконечный запуск консольных окон на экране Pro — HWID кешируется, reg запускается без окна; обновление тоже стартует скрыто.": "<strong>1.3.88.</strong> Desktop: fixed endless console windows on the Pro screen — HWID is cached and reg runs hidden; the updater also launches hidden.",
    "<strong>1.3.89.</strong> Desktop: выбор акцента в настройках теперь реально перекрашивает весь интерфейс (раньше менялась только внутренняя переменная) и показывает текущий цвет.": "<strong>1.3.89.</strong> Desktop: the accent picker in settings now actually recolors the whole interface (before, only an internal variable changed) and shows the current color.",
    "<strong>1.3.90.</strong> Desktop: обводка карточек при наведении, свечение и фоновая подсветка теперь используют выбранный акцент, а не фиксированный фиолетовый.": "<strong>1.3.90.</strong> Desktop: card hover outline, glow and background highlight now use the selected accent instead of a fixed purple.",
    "<strong>1.3.91.</strong> Desktop: фильтр обложки теперь реально попадает в активность Discord — отфильтрованная обложка загружается и подставляется в статус.": "<strong>1.3.91.</strong> Desktop: the cover filter now actually reaches the Discord activity — the filtered cover is uploaded and used in the status.",
    "<strong>1.3.29.</strong> Переключатель языка на сайте и в popup расширения: кнопки RU/EN с подсветкой активного.": "<strong>1.3.29.</strong> Language switcher on the site and in the extension popup: RU/EN buttons with the active one highlighted.",
    "<strong>1.3.28.</strong> Исправлено возвращение русского текста при переключении EN → RU на сайте.": "<strong>1.3.28.</strong> Fixed Russian text coming back when switching EN → RU on the site.",
    "<strong>1.3.27.</strong> Авторское право: © 2026 Александр Олин (Nemo). Ник Nemo сохранён в брендинге.": "<strong>1.3.27.</strong> Copyright: © 2026 Alexander Olin (Nemo). The Nemo nickname is kept in the branding.",
    "<strong>1.3.26.</strong> Добавлен текст лицензии в архив, репозиторий и на сайт.": "<strong>1.3.26.</strong> License text added to the archive, repository and site.",
    "<strong>1.3.25.</strong> Полный RU/EN перевод приложения, веб-панели и сайта.": "<strong>1.3.25.</strong> Full RU/EN translation of the app, web panel and site.",
    "<strong>1.3.24.</strong> Мастер первого запуска, проверка обновлений, профили Discord, экспорт/импорт правил, локальная история с CSV, логи, горячие клавиши, умная пауза, glob-правила и веб-панель.": "<strong>1.3.24.</strong> First-run wizard, update check, Discord profiles, rules export/import, local history with CSV, logs, hotkeys, smart pause, glob rules and the web panel.",
    "<strong>1.3.22.</strong> Компактные карточки правил, пиксельные тумблеры, уменьшенное зерно обложки.": "<strong>1.3.22.</strong> Compact rule cards, pixel toggles, reduced cover grain.",
    "<strong>1.3.20.</strong> Несколько Discord-активностей одновременно, статические сайты и отслеживание окон через WinAPI.": "<strong>1.3.20.</strong> Several Discord activities at once, static sites and window tracking via WinAPI.",
    "Гайд": "Guide",
    "К содержимому": "Skip to content",
    "Гайд по Android 📖": "Android guide 📖",
    "Оплата через": "Payment via",
    "Архив с приложением не содержит расширения — оно распространяется отдельно через магазины браузеров. <a href=\"https://github.com/nemo-prog/vexcord/releases\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent)\">Страница релизов на GitHub ↗</a> <a class=\"header-github header-support\" href=\"https://discord.com/users/1138767780225761321\" target=\"_blank\" rel=\"noopener\" data-i18n=\"supportShort\">Поддержка</a>": "The app archive does not include the extension — it is distributed separately through browser stores. <a href=\"https://github.com/nemo-prog/vexcord/releases\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent)\">GitHub releases page ↗</a> <a class=\"header-github header-support\" href=\"https://discord.com/users/1138767780225761321\" target=\"_blank\" rel=\"noopener\" data-i18n=\"supportShort\">Support</a>",
    "<a href=\"./privacy.html\">Конфиденциальность</a> · <a href=\"#license\">Лицензия</a> · без телеметрии": "<a href=\"./privacy.html\">Privacy</a> · <a href=\"#license\">License</a> · no telemetry",
    "<a href=\"./privacy.html\">Конфиденциальность</a> · <a href=\"./index.html#license\">Лицензия</a> · без телеметрии": "<a href=\"./privacy.html\">Privacy</a> · <a href=\"./index.html#license\">License</a> · no telemetry",
    "<a href=\"./index.html#license\">Лицензионное соглашение</a> · без телеметрии": "<a href=\"./index.html#license\">License agreement</a> · no telemetry",
    "Гайд по Android: первое скачивание и запуск": "Android guide: first download and launch",
    "Что делать сразу после того, как вы скачали APK VexCord Mobile.": "What to do right after downloading the VexCord Mobile APK.",
    "Скачайте APK кнопкой «Скачать на Android» на главной странице. Разрешите браузеру установку неизвестных приложений, когда Android запросит это.": "Download the APK with the \"Download for Android\" button on the main page. Allow the browser to install unknown apps when Android asks.",
    "Откройте APK и завершите установку. При первом запуске автоматически откроется пошаговый гайд — его не нужно искать в меню.": "Open the APK and finish installation. A step-by-step guide opens automatically on first launch — no need to look for it in the menu.",
    "На шаге «Доступы и питание» дайте доступ к уведомлениям и отключите оптимизацию батареи: без этого активность может не определяться в фоне.": "On the \"Access & battery\" step, grant notification access and disable battery optimization: otherwise the activity may not be detected in the background.",
    "На шаге «Подключение к Discord» выберите Social SDK (рекомендуется, нужен Discord на телефоне) или Gateway (нужен user token, неофициальный метод).": "On the \"Connect to Discord\" step, choose Social SDK (recommended, Discord on the phone required) or Gateway (user token required, unofficial method).",
    "На шаге «Приложения и PRO» проверьте базовые правила и при необходимости активируйте Pro по ключу и Discord ID.": "On the \"Apps & PRO\" step, check the default rules and activate Pro with your key and Discord ID if needed.",
    "Гайд повторяется после обновления версии — в нём есть отдельный шаг про аккаунты, облачную синхронизацию и автообновление.": "The guide repeats after a version update — it has a separate step about accounts, cloud sync and auto-update.",
    "1. Установка": "1. Installation",
    "Скачайте APK VexCord Mobile и установите его на Android 8+. При первом запуске откроется онбординг из 5 шагов — он же появится снова после обновления версии.": "Download the VexCord Mobile APK and install it on Android 8+. On first launch a 5-step onboarding opens — it appears again after a version update.",
    "2. Доступы": "2. Permissions",
    "На шаге «Доступы и питание» дайте приложению доступ к уведомлениям и отключите оптимизацию батареи для VexCord — иначе медиа-активность может не определяться в фоне.": "On the \"Access & battery\" step, grant notification access and disable battery optimization for VexCord — otherwise media activity may not be detected in the background.",
    "3. Подключение к Discord": "3. Connecting to Discord",
    "Рекомендуется Social SDK: без токена и без ПК, но Discord должен быть установлен и залогинен на телефоне. Gateway работает без ПК, требует user token и несёт риск нарушения ToS Discord. Bot-токен не подойдёт.": "Social SDK is recommended: no token and no PC, but Discord must be installed and logged in on the phone. Gateway works without a PC, needs a user token and risks a Discord ToS violation. A bot token won't work.",
    "4. Правила активности": "4. Activity rules",
    "В разделах «Сайты» и «Приложения» уже есть базовые правила. ненужные можно выключить или удалить, свои — добавить по имени пакета или хосту.": "The \"Sites\" and \"Apps\" sections already have default rules. Unneeded ones can be disabled or deleted; add your own by package name or host.",
    "Pro и активация": "Pro and activation",
    "Ключ привязывается к Discord ID один раз и не может использоваться на другом аккаунте.": "The key is bound to a Discord ID once and cannot be used on another account.",
    "Откройте вкладку <strong>Pro</strong> в приложении (на ПК — Настройки → Pro).": "Open the <strong>Pro</strong> tab in the app (on PC — Settings → Pro).",
    "Введите ключ вида <code>VEX-PRO-XXXX-XXXX-XXXX</code> и свой Discord ID (15–20 цифр).": "Enter a key like <code>VEX-PRO-XXXX-XXXX-XXXX</code> and your Discord ID (15–20 digits).",
    "Нажмите «Активировать». Сервер подтвердит ключ и привяжет его к вашему Discord ID.": "Click \"Activate\". The server confirms the key and binds it to your Discord ID.",
    "После активации становятся доступны пресеты, правила, история/статистика, темы, Rich Presence+ и облачная синхронизация.": "After activation you get presets, rules, history/statistics, themes, Rich Presence+ and cloud sync.",
    "Если ключ уже привязан к другому аккаунту — используйте другой ключ из вашего набора.": "If the key is already bound to another account, use another key from your set.",
    "Мульти-аккаунт и облачная синхронизация": "Multi-account and cloud sync",
    "Несколько аккаунтов": "Multiple accounts",
    "В мобильном: Настройки → «Аккаунты Discord». Добавьте user-токены с названиями и переключайтесь между ними — активный используется для Gateway. Старый токен переносится автоматически. На ПК «Профили Discord» — это Application ID, а не user-аккаунты.": "On mobile: Settings → \"Discord accounts\". Add user tokens with labels and switch between them — the active one is used for Gateway. The old token is migrated automatically. On PC, \"Discord profiles\" are Application IDs, not user accounts.",
    "Включите синхронизацию в Настройках на ПК и в мобильном. Кнопки «Отправить» / «Получить» переносят настройки, правила и пресеты. На ПК облако дополнительно подтягивается при запуске. Токены, ключи и Discord ID не передаются.": "Enable sync in Settings on PC and mobile. \"Send\" / \"Receive\" transfer settings, rules and presets. On PC the cloud is also pulled at startup. Tokens, keys and Discord IDs are never transferred.",
    "Обновления": "Updates",
    "При выходе новой версии приложение само покажет диалог и начнёт скачивание APK. Разрешите установку из неизвестных источников, нажмите «Установить». Онбординг повторится для новой версии.": "When a new version is out, the app shows a dialog and starts downloading the APK. Allow installation from unknown sources and press \"Install\". Onboarding repeats for the new version.",
    "7. Гарантии.": "7. Warranty.",
    "<strong>7. Гарантии.</strong> Продавец гарантирует, что на дату передачи ключ проходит проверку в приложении VexCord. Программа предоставляется «как есть»; подробности — в <a href=\"./index.html#license\">лицензионном соглашении</a>.": "<strong>7. Warranty.</strong> The seller guarantees that on the transfer date the key passes verification in the VexCord app. The software is provided \"as is\"; details are in the <a href=\"./index.html#license\">license agreement</a>.",
    "лицензионном соглашении": "license agreement",
    "Полные описания выпусков: <a href=\"https://github.com/nemo-prog/vexcord/releases\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent)\">страница релизов на GitHub ↗</a> <a class=\"header-github header-support\" href=\"https://discord.com/users/1138767780225761321\" target=\"_blank\" rel=\"noopener\" data-i18n=\"supportShort\">Поддержка</a>": "Full release notes: <a href=\"https://github.com/nemo-prog/vexcord/releases\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent)\">GitHub releases page ↗</a> <a class=\"header-github header-support\" href=\"https://discord.com/users/1138767780225761321\" target=\"_blank\" rel=\"noopener\" data-i18n=\"supportShort\">Support</a>",
    "страница релизов на GitHub ↗": "GitHub releases page ↗",
    "<strong>1.3.92.</strong> Переводы: сайт полностью переводится на всех страницах (гайд получил переключатель RU/EN, восстановлены записи changelog, добавлены недостающие строки), приложение — 34 пропущенных перевода и десятки строк вне tr(), расширение — подписи медиа-кнопок.": "<strong>1.3.92.</strong> Translations: the site is fully translated on every page (the guide got its RU/EN switcher, changelog entries repaired, missing strings added), the app got 34 missing translations plus dozens of strings outside tr(), and the extension translated its media button labels.",
    "<strong>1.3.93.</strong> Мобильное приложение: RU/EN перевод интерфейса (248 строк) и переключатель языка в Настройках; по умолчанию язык берётся из системы.": "<strong>1.3.93.</strong> Mobile app: RU/EN interface translation (248 strings) and a language switch in Settings; the default language follows the system.",
    "<strong>1.3.94.</strong> Мобильное приложение: заголовки секций и статусы в верхнем регистре тоже переводятся (регистронезависимый словарь).": "<strong>1.3.94.</strong> Mobile app: uppercase section headers and statuses are translated too (case-insensitive dictionary).",
    "<strong>1.3.95.</strong> Мобильное приложение: навигация снова сбоку на телефоне (возврат нижней панели от 1.3.85), остальные улучшения дизайна сохранены.": "<strong>1.3.95.</strong> Mobile app: navigation is back on the side on phones (the 1.3.85 bottom bar is reverted); other design improvements are kept.",
    "<strong>1.3.96.</strong> Сайт: анимации (появление секций при прокрутке, парение окна, живой пиксельный фон, полоса прогресса, ховеры кнопок и карточек), контраст подписей исправлен и ссылки в тексте подчёркнуты — Lighthouse Accessibility 100.": "<strong>1.3.96.</strong> Site: animations (scroll reveals, floating window, living pixel background, progress bar, button and card hovers), fixed label contrast and underlined in-text links — Lighthouse Accessibility 100.",
    "<strong>1.3.97.</strong> Анимации везде: сайт — пиксельная загрузка, подсветка карточек за курсором, подчёркивание заголовков, глитч логотипа, мигающие точки окна; расширение — появление вкладок и карточек, пульс индикатора, отклик кнопок и ползунка, тост; ПК — плавные наведение/выбор, пульс индикатора эфира, появление и затухание уведомлений; телефон — пульс точек статуса, плавная подсветка навигации, нажатие кнопок, прогресс загрузки, смена экранов.": "<strong>1.3.97.</strong> Animations everywhere: site — pixel boot, cursor spotlight on cards, heading underline, logo glitch, blinking window dots; extension — tab and card entrance, status pulse, button and slider feedback, toast; desktop — smooth hover/selection, live-dot pulse, notice fade in/out; phone — status dot pulse, animated nav highlight, button press, download progress, screen fade.",
    "<strong>1.3.98.</strong> Мобильное приложение: исправлен таймаут при скачивании обновления — увеличены сетевые таймауты, добавлена докачка с места обрыва и повторы, ошибка сети показывается понятным текстом.": "<strong>1.3.98.</strong> Mobile app: fixed the update download timeout — longer network timeouts, resume from where it stopped, retries, and a clear message for network errors.",
    "Тур по интерфейсу": "Interface tour",
    "Коротко о том, что умеет VexCord: листай стрелками, точками или подожди — слайды сменятся сами.": "A quick look at what VexCord can do: browse with arrows, dots, or just wait — slides advance by themselves.",
    "<strong>1.3.99.</strong> Анимации и тур: на сайте появился интерактивный тур по интерфейсу с макетами экранов и автопрокруткой, пиксельная загрузка, подсветка карточек за курсором и глитч логотипа; расширение, ПК и телефон получили плавные переходы, пульс индикаторов и отклик кнопок.": "<strong>1.3.99.</strong> Animations and a tour: the site now has an interactive interface tour with screen mockups and autoplay, plus a pixel boot, cursor spotlight on cards and a logo glitch; the extension, desktop app and phone got smooth transitions, pulsing indicators and button feedback.",
    "<strong>1.3.100.</strong> ПК: исправлена обводка панелей при наведении — смешивание цветов больше не теряет прозрачность.": "<strong>1.3.100.</strong> Desktop: fixed the panel outline on hover — color mixing no longer drops transparency.",
    "<strong>1.3.101.</strong> Мобильное приложение: Social SDK больше не пугает «SDK не установлен» — показывается честный статус «Не подключено», доступность SDK и кнопка перехода на GATEWAY; карточка режима теперь сразу под выбором подключения.": "<strong>1.3.101.</strong> Mobile app: Social SDK no longer says \"SDK not installed\" — it shows an honest \"Not connected\" status, SDK availability and a switch to GATEWAY; the mode card now sits right below the connection selector.",
    "<strong>1.3.102.</strong> Мобильное приложение: режим «Social SDK» в интерфейсе переименован в «APP ID» — приложение просит Application ID, а не Social SDK.": "<strong>1.3.102.</strong> Mobile app: the \"Social SDK\" mode is renamed to \"APP ID\" in the interface — the app asks for an Application ID, not Social SDK.",
    "<strong>1.3.103.</strong> ПК: подсветка при наведении теперь появляется у каждой панели списка, а не только у первой.": "<strong>1.3.103.</strong> Desktop: the hover outline now appears on every panel in a list, not just the first one.",
    "<strong>1.3.104.</strong> ПК: рамки полей ввода и выделение теперь сразу в цвете сохранённой темы (стиль применялся до загрузки настроек).": "<strong>1.3.104.</strong> Desktop: input field outlines and selection now match the saved theme immediately (the style was applied before settings loaded).",
    "<strong>1.3.105.</strong> ПК-приложение, расширение и сайт: интерфейс стал чуть темнее (фон и панели) для более глубокого контраста.": "<strong>1.3.105.</strong> Desktop app, extension and site: the interface is slightly darker (background and panels) for deeper contrast.",
    "<strong>1.3.106.</strong> ПК-приложение, расширение и сайт: интерфейс стал ещё темнее.": "<strong>1.3.106.</strong> Desktop app, extension and site: the interface is even darker.",
    "<strong>1.3.107.</strong> Расширение: аватарки больше не подменяются заглушкой «?» навсегда — при неудачной загрузке рисуется фон-заглушка, а настоящая картинка перекрывает её, когда догрузится.": "<strong>1.3.107.</strong> Extension: avatars are no longer permanently replaced with a \"?\" placeholder - a fallback background is drawn on failure and the real image covers it once loaded.",
    "<strong>1.3.108.</strong> Кастомные активности стали отдельными статическими карточками: у каждой своё Application ID из Discord Developer Portal, они не заменяют медиа. В Pro можно включить несколько одновременно.": "<strong>1.3.108.</strong> Custom activities are now separate static cards with their own Application ID from Discord Developer Portal: they no longer replace media. Pro can enable several at once.",
    "<strong>1.3.109.</strong> Кастомные активности теперь добавляются кнопкой «+ Добавить активность» и сворачиваются в компактные строки: настройки каждой открываются отдельно.": "<strong>1.3.109.</strong> Custom activities are now added with the \"+ Add activity\" button and collapse into compact rows, with each activity having its own settings panel.",
    "<strong>1.3.110.</strong> В списке кастомных активностей вместо значков слова: «Вкл/Выкл», «Открыть/Свернуть», «Копия», «Удалить». Английские подписи заменены на русские.": "<strong>1.3.110.</strong> Custom activity list uses words instead of icons: On/Off, Open/Collapse, Copy, Delete. English labels replaced with Russian.",
    "<strong>1.3.111.</strong> Исправлено: облачная синхронизация при запуске больше не затирает локальные кастомные активности. Для кастомной активности добавлено предупреждение, что тип «Соревнуется» может не отображаться в профиле; новые активности создаются с типом «Играет».": "<strong>1.3.111.</strong> Fixed: cloud sync no longer overwrites local custom activities at startup. Custom activities now warn that the \"Competing\" type may not show in your profile; new activities default to \"Playing\".",
    "<strong>1.3.176.</strong> Исправлены зависания при привязке Discord ID и активации ключа Pro: сетевые запросы и синхронизация теперь выполняются в фоне и больше не блокируют интерфейс и не конфликтуют с блокировкой настроек. Кнопки «Привязать», «Отправить в облако», «Получить из облака» и список устройств снова работают без зависаний. Запуск с Windows стал надёжнее: если системный трей ещё не готов, окно не останется невидимым.": "<strong>1.3.176.</strong> Fixed freezes when linking a Discord ID and activating a Pro key: network requests and sync now run in the background and no longer block the UI or conflict with the settings lock. The Link, Push to cloud, Pull from cloud and device list buttons work without hangs again. Windows startup is more reliable: if the system tray is not ready yet, the window will not stay invisible.",
    "<strong>1.3.175.</strong> Исправлен запуск вместе с Windows: VexCord с флагом --minimized теперь действительно стартует свёрнутым в системный трей и не показывает окно при входе в Windows.": "<strong>1.3.175.</strong> Fixed launch with Windows: VexCord with the --minimized flag now truly starts minimized to the system tray and does not show its window at sign-in.",
    "<strong>1.3.174.</strong> Привязку ключа Pro можно перенести на новый Discord ID прямо из приложения. Облачная синхронизация при запуске подтягивает свежие настройки и отправляет самые актуальные изменения. В «Настройках» появилась кнопка «Проверить обновления», в окне Pro осталась одна кнопка перехода в раздел PRO, исправлены старые ссылки на сайте. Добавлены английские переводы новых строк и очищены старые архивы на сайте.": "<strong>1.3.174.</strong> You can now move a Pro key link to a new Discord ID right from the app. Cloud sync pulls fresh settings on startup and pushes the latest changes. Settings now has a Check for updates button, the Pro dialog has a single button to open the PRO tab, and old site links are fixed. Added English translations for new strings and cleaned old archives from the site.",
    "<strong>1.3.173.</strong> Привязка Discord ID теперь доступна и без Pro: бесплатный аккаунт можно привязать для облачного сохранения настроек. Если ID уже привязан к ключу Pro, ключ восстановится автоматически на новом ПК.": "<strong>1.3.173.</strong> Discord ID linking is now available without Pro: a free account can be linked for cloud settings saving. If the ID is already linked to a Pro key, the key is restored automatically on a new PC.",
    "<strong>1.3.172.</strong> В «Привязках» оставлено только поле Discord ID и кнопка привязки — без поля ключа. Настройки автоматически уходят в облако после изменений.": "<strong>1.3.172.</strong> The Links tab now has only the Discord ID field and the link button — no key field. Settings are automatically pushed to the cloud after changes.",
    "<strong>1.3.167.</strong> Окна «Первый запуск» и Pro теперь полностью перекрывают фон: добавлена затемняющая подложка, а рамка обводит всё окно вместе с заголовком. Белые и цветные полоски от фоновых кнопок больше не выглядывают из-за модалки.": "<strong>1.3.167.</strong> The First-run and Pro dialogs now fully cover the background: added a dimmed backdrop and the frame wraps the whole window including the title bar. White and colored stripes from background buttons no longer peek out from behind the modal.",
    "<strong>1.3.167.</strong> Окна «Первый запуск» и Pro теперь полностью перекрывают фон: добавлена затемняющая подложка, а рамка обводит всё окно вместе с заголовком. Белые и цветные полоски от фоновых кнопок больше не выглядывают из-за модалки. 1.3.165: исправлена проверка подключения к Discord (handshake READY), из-за которой в 1.3.164 активности могли не отправляться. 1.3.164: проверка ID приложения и понятные ошибки Discord для кастомных активностей.": "<strong>1.3.167.</strong> The First-run and Pro dialogs now fully cover the background: added a dimmed backdrop and the frame wraps the whole window including the title bar. White and colored stripes from background buttons no longer peek out from behind the modal. 1.3.165: fixed the Discord connection check (READY handshake) that could stop activities from being sent in 1.3.164. 1.3.164: application ID validation and clear Discord errors for custom activities.",
    "<strong>1.3.163.</strong> Автообновление: приложение само проверяет новые версии, скачивает архив и перезапускается. Повышена стабильность Discord Rich Presence — активность больше не пропадает при переподключениях. В настройках появился переключатель автообновления.": "<strong>1.3.163.</strong> Auto-update: the app checks for new versions, downloads the archive and restarts itself. Improved Discord Rich Presence stability — the activity no longer disappears on reconnects. A new auto-update toggle appeared in Settings.",
    "<strong>1.3.162.</strong> Исправлено исчезновение активности Discord: RPC-воркер больше не копит зависшие подключения, сам отвечает на PING и периодически повторяет SET_ACTIVITY. Иконки бренда в шапке и карточке предпросмотра обновлены.": "<strong>1.3.162.</strong> Fixed Discord activity disappearing: the RPC worker no longer accumulates stuck connections, answers PING itself and periodically resends SET_ACTIVITY. Brand icons in the header and preview card have been updated.",
    "<strong>1.3.161.</strong> Глобальный редизайн 2.0: ПК-приложение, мобильное приложение, главный сайт, расширение и визитка получили по 10 новых деталей — пиксельные HUD-панели, статус-полосы, клавиши-подсказки, живые индикаторы и обновлённые экраны.": "<strong>1.3.161.</strong> Global 2.0 redesign: desktop app, mobile app, main site, extension and business card each got 10 new details — pixel HUD panels, status strips, key hints, live indicators and refreshed screens.",
    "<strong>1.3.160.</strong> Сайт: вернули пиксельный фон — тёмная мозаика снова видна на всей странице, в шапке, карточках, окне предпросмотра и блоке тура, а не только в приложении и расширении.": "<strong>1.3.160.</strong> Site: restored the pixel background — the dark mosaic is visible again across the page, header, cards, preview window and tour stage, not just in the app and extension.",
    "<strong>1.3.159.</strong> Дизайн-пасс: убран случайный водяной знак NEMO из фона, кнопки панелей в шапке получили понятные пиксельные иконки и подсказки, карточки кастомных активностей выстроены в аккуратные две строки без переносов, известные сайты и программы — с фирменными цветами, а редактор CSS тем стал шире и читабельнее. Исправлены подписи с аббревиатурами («ID приложения», «CSS темы»), в Pro снова доступен свой акцент (HEX).": "<strong>1.3.159.</strong> Design pass: removed the stray NEMO background watermark, header panel toggles got clear pixel icons and tooltips, custom activity cards use a tidy two-row layout, known sites and apps get brand-colored icons, and the theme CSS editor is wider and easier to read. Fixed labels with acronyms (“App ID”, “CSS themes”), and Pro users can set a custom accent (HEX) again.",
    "<strong>1.3.158.</strong> Исправлены кнопки и выбранные пункты меню: убраны внутренние швы, из-за которых сквозь заливку просвечивала рамка и кнопка выглядела как «кнопка внутри кнопки». Теперь у каждого элемента один аккуратный контур.": "<strong>1.3.158.</strong> Fixed buttons and selected menu items: removed inner seams that let the border show through the fill and made buttons look like a button inside a button. Every element now has a single clean outline.",
    "<strong>1.3.157.</strong> Тумблеры в приложении и расширении перерисованы: аккуратная ступенчатая дорожка и плавный бегунок без наезжающей галочки. Twitch добавлен в список сайтов и теперь отображается в активности Discord.": "<strong>1.3.157.</strong> Redesigned toggles in the desktop app and extension: a clean stepped track and smooth knob with no overlapping checkmark. Twitch is now a built-in site and shows up in Discord activity.",
    "<strong>1.3.156.</strong> Исправлены обновления активности при смене трека: каждое обновление отправляется через свежее подключение к Discord, поэтому карточка больше не застревает на старом треке. Пиксельный фон возвращён на все панели приложения и расширения, ступенчатая обводка теперь идёт по всему периметру панелей и кнопок, предпросмотр карточки больше не наезжает на заголовок.": "<strong>1.3.156.</strong> Fixed activity updates on track change: every update now uses a fresh Discord connection, so the card no longer gets stuck on the old track. Pixel background is restored on all desktop app and extension panels, stepped outlines now run around the whole perimeter of panels and buttons, and the activity preview no longer overlaps its heading.",
    "<strong>1.3.155.</strong> Исправлены цвета и обводки кнопок: сетка и точки убраны со всех панелей, квадратики заменены словами, предпросмотр скрывается кнопкой.": "<strong>1.3.155.</strong> Fixed button colors and outlines: grids and dots removed from all panels, square glyphs replaced with words, preview is hideable.",
    "<strong>1.3.154.</strong> ???????????? ????????? ?????????? ????? ??????/????????; ???????? ??????-????? ??? ???? ???????? (????????, ?).": "<strong>1.3.154.</strong> Custom activity preview can be hidden or shown; added a fallback font for all fancy symbols.",
    "<strong>1.3.153.</strong> ?????????? ??????? ????????? ????????? ???????????: ???? ? ?????? ?????? ?? ??????????, ???????????? ?????.": "<strong>1.3.153.</strong> Fixed custom activity editor layout: fields and buttons no longer truncate, preview stays alongside.",
    "<strong>1.3.152.</strong> ??????? ??????-?????: drag-and-drop ? ????? ???????????? ????????? ???????????, ???????????? ???? ? ??????? ????????????? ? ??-??????????; ???????? hero ? ???????????? ???? ????? ?? ?????; ??????? ???????? ? ??????????; ??????? touch-???? ? ?????????.": "<strong>1.3.152.</strong> Big design release: drag-and-drop and live card preview, theme preview and quick toggles on desktop; animated hero and numbered guide on sites; slider ticks in the extension; larger mobile touch targets.",
    "<strong>1.3.151.</strong> ??????? ?????? ?????? ?????? ???? ?? ???? ?????????? ????? ? ? ??????????, ? ?? ?????.": "<strong>1.3.151.</strong> Dark button outlines now follow every stepped corner in the extension and on the site.",
    "<strong>1.3.150.</strong> ?????? ?????????? ?????? ?? ???????? ?????: ????? ????, ??????? ??????????? ???????.": "<strong>1.3.150.</strong> Extension buttons no longer truncate words: wider popup and full labels.",
    "<strong>1.3.149.</strong> ?????????? ???? ?????? ? ???????? ????????? ?? ????? ? ? ??????? card.html.": "<strong>1.3.149.</strong> Stepped pixel corners applied to site buttons and the card.html business card.",
    "<strong>1.3.148.</strong> ??? ??? ?????: ???????????? (??????????/?????/?????????), ????????? mute ? ????? ??????? ????????? ??????????.": "<strong>1.3.148.</strong> Three more features: media keys (previous/play-pause/next), system mute and a custom activity timer reset.",
    "<strong>1.3.147.</strong> ??? ????? ???????? ? ??????????: ??????????????? Discord, ??????????? ???????? ??????? ? ?????? ???????? ??????????.": "<strong>1.3.147.</strong> Three new quick actions in settings: reconnect Discord, copy the current status and check for updates manually.",
    "<strong>1.3.146.</strong> ?????? ?????? ?????????? ???????? ??????????? ?????????? ????, ??? ? ?????????? ??????????.": "<strong>1.3.146.</strong> Extension popup buttons now use stepped pixel corners, matching the desktop app.",
    "<strong>1.3.145.</strong> ?????? ?????-???????? ? ?????? ? ??? ???????? ?? ???????????? ??????, ?? ??? ??????? ??????.": "<strong>1.3.145.</strong> Removed the dot texture from buttons ? they keep stepped corners but no grid inside.",
    "<strong>1.3.144.</strong> ?????? ?????????? ???????? ??????????? ???????????? ???? ? ?????-????????, ??? ? ?????? ??????????.": "<strong>1.3.144.</strong> UI buttons now use stepped pixel corners and dot texture, matching the extension panel.",
    "<strong>1.3.143.</strong> ?????????? ????????? ????? ???? ? ?????? ?????????? Windows: ?????? ????? ?????? ? ?????? ? ?????? ????.": "<strong>1.3.143.</strong> Restored the native Windows frame with a dark title bar: standard buttons always stay in the right corner.",
    "<strong>1.3.142.</strong> ?????? ????????? ??????? ? ??????? ???? ???? ??? ??????? ???????.": "<strong>1.3.142.</strong> Title bar buttons are flush with the right window edge, without the extra gap.",
    "<strong>1.3.141.</strong> ?????????? ?????? ?????????? ?????????: ?????????? ??????, ?????? ???????????? ? ???????.": "<strong>1.3.141.</strong> Tidier custom title bar buttons: uniform size, alignment and spacing.",
    "<strong>1.3.140.</strong> ????? ?????? ????????? ????: ?????? ?????? VexCord ?????? ????????? ?????, ???????, ??????? LOCAL PRESENCE ? ???? ?????? ????????/??????????/??????? ? ??????????????? ? resize-??????.": "<strong>1.3.140.</strong> New custom window title bar: dark VexCord panel instead of the system chrome, with logo, LOCAL PRESENCE label, custom minimize/maximize/close buttons, dragging and a resize grip.",
    "<strong>1.3.139.</strong> ?????????? ???????? ?? ???????: ???? ?????? ????????????? ?????????? ? ????, ? ????????? ??????/???? ???? ?????????? ??? ?? ?????.": "<strong>1.3.139.</strong> Fixed the X button: the window now really hides to tray, and relaunching or the tray menu brings it back.",
    "<strong>1.3.138.</strong> ??????? ???????? CPU ???????????: ????? ?? ????????? ?????? ???????? ???????????? ?????????, ???? ???????????; ??????? ????????????? ??????????? ??? ?????? ????????????? ???????? (?? ???????? ????????).": "<strong>1.3.138.</strong> Lowered UI CPU usage: card dots are drawn from a cached texture, repaint is throttled, and RPC workers exit when their parent process dies.",
    "<strong>1.3.137.</strong> ?????????? ?????? ???????????? ???????????? ???????: ?????????? ?????? ?? ???????? ??????? ????????/?????? ? ???????? ?????? (????????, ??? ???????? ????????? ?? FunPay).": "<strong>1.3.137.</strong> Fixed a false positive in the ad blocker: the extension no longer clicks normal Close/Continue buttons in site dialogs (e.g. when sending a screenshot on FunPay).",
    "<strong>1.3.136.</strong> ????-?????? ?????? ?????? ????? ???? (??? ?????) ?? ???? ??????? ???????.": "<strong>1.3.136.</strong> Sleep timer now only mutes audio (no pause) across all tab frames.",
    "<strong>1.3.135.</strong> ????????? ????-?????? ??????????: ?? ???????????? ???? ??????? ??????????? (?????/??? ?? ???? ??????? ???????, ????????? ???? ??? ???????? ???????).": "<strong>1.3.135.</strong> Fixed the extension sleep timer: when it fires, audio is actually stopped (pause/mute across tab frames, with an audible-tab fallback).",
    "<strong>1.3.134.</strong> ??????????: ????? ???????? ?? ????????????? IPC Discord ???????? ???????? SET_ACTIVITY ? ???????? ?????????????, ?????????? ????? ?????????? ????? ????? ?????????.": "<strong>1.3.134.</strong> Fixed: after switching to nonblocking IPC, Discord stopped receiving SET_ACTIVITY ? sending is restored and activities appear immediately when enabled.",
    "<strong>1.3.133.</strong> ??????????? ????????? ?????????? ?????? ???????? ?? Discord ?????: ?????? ????????? IPC-?????????? ?????? ??????? CLEAR; ?????????? ????? ????????????? ????????????? ??? ??????????? VexCord.": "<strong>1.3.133.</strong> Disabled custom activities now disappear from Discord immediately: the worker closes its IPC connection instead of sending CLEAR; activities reappear automatically without restarting VexCord.",
    "<strong>1.3.132.</strong> ??????????: RPC-?????? ?????? ?? ?????????? ????? Discord ? 100 ??????????? ? ?????? ??????? ????? ?????????????, ??? ?????? ?????????? ??? ????????? handshake.": "<strong>1.3.132.</strong> Fixed: the RPC worker no longer exhausts Discord?s 100-connection limit ? replies are read without blocking and failed handshakes no longer leak connections.",
    "<strong>1.3.131.</strong> ???? Discord ???????, ?? ??? ????????? RPC-?????? ?? ?????? pipe (????????, ????? ????????), ? ??????? ?????? ????? ?????????, ??? RPC ?????????? ? ????? ????????????? Discord.": "<strong>1.3.131.</strong> When Discord is running but its local RPC pipe is unavailable (e.g. after a restart), the status now clearly says RPC is unavailable and Discord should be restarted.",
    "<strong>1.3.130.</strong> ??????????: ?????????? ?????? ?? ????????? ????? ??????????? Discord ? RPC-?????? ?????? ?? ???????? ?? ???????? ?????? ? ???????????????? ? ?????? IPC-??????.": "<strong>1.3.130.</strong> Fixed: presence no longer disappears after restarting Discord ? the RPC worker no longer hangs waiting for a reply and reconnects to the new IPC pipe.",
    "<strong>1.3.129.</strong> ??????????: ????????? ???????????? (preroll/midroll/VAST) ?? ?????? ? ???????? ????? ?????????????? ? ??????????, ????? ??????? ?? ????????????.": "<strong>1.3.129.</strong> Extension: ad video inserts (preroll/midroll/VAST) on movie sites are instantly skipped and hidden so ads do not show.",
    "<strong>1.3.128.</strong> ??????????: ?? Behance ?????????? ????????? ???????? ???????? ?? ??????? ????????/Sponsored/AD?; ????????? ?????? ? ???? Adobe-??????????.": "<strong>1.3.128.</strong> Extension: hide promoted project cards on Behance by their explicit ad label; add Adobe telemetry domains and paths.",
    "<strong>1.3.127.</strong> ???????? ??????????? ?????? ??????????: URL-??????? ???????? (`ads_banner`, `/banners/` ?? ???????? ?????, `/ads/` ? ???????) ? ?????? Sentry CDN.": "<strong>1.3.127.</strong> Expanded the built-in blocklist with URL filters for banner images and Sentry CDN domains.",
    "<strong>1.3.126.</strong> Расширен собственный список блокировки: добавлены домены рекламных сетей, аналитики/трекеров и майнеров. Чужие исходники и публичные списки не используются — правила остаются частью VexCord.": "<strong>1.3.126.</strong> Expanded the built-in blocklist with more ad networks, analytics/tracker domains and crypto-mining domains. No third-party source code or filter lists are used — the rules remain part of VexCord.",
    "<strong>1.3.125.</strong> Исправлено расширение: состояние громкости восстанавливается после перезагрузки страницы; mute из панели сохраняет прежний уровень; исключённые сайты больше не попадают в список источников; рекламные элементы помечаются и возвращаются при выключении блокировки; после рекламы восстанавливается нужное видео; белый список работает и для DOM-рекламы; счётчик рекламы не дублируется; после обновления переинъецируется url-cleaner; устранена гонка переключения сайтов; YouTube определяется по точному хосту; перестали пропадать панели сайтов и рекомендации YouTube.": "<strong>1.3.125.</strong> Fixed the extension: volume state restores after page reload; popup mute keeps the previous level; excluded sites no longer leak into sources; hidden ad elements are restored when blocking is disabled; the right video is restored after ads; whitelist applies to DOM ads too; ad stats no longer double-count; url-cleaner is re-injected after update; site-switch race fixed; YouTube is matched by exact host; site panels and YouTube recommendations are no longer removed.",
    "<strong>1.3.124.</strong> Исправлено: блок активации VexCord Pro (статус, ключ, Discord ID, кнопки «Активировать» и «Купить», преимущества, поддержка) перенесён в самый верх вкладки Pro.": "<strong>1.3.124.</strong> Fixed: the VexCord Pro activation block (status, key, Discord ID, Activate and Buy buttons, benefits, support) moved to the very top of the Pro tab.",
    "<strong>1.3.123.</strong> Исправлено:сорвана миграция встроенной темы Spotify (правки CSS больше не стираются); музыка больше не вытесняется кастомной карточкой с тем же ID; статус Discord теперь показывает реальное подключение; версия в свойствах exe обновляется автоматически; исправлены битые русские строки, умная пауза, меню пресетов в трее, защита настроек от секретов из облака, правила по времени/дням и HWID-привязка лицензии. Расширение: громкость вкладки переживает перезапуск service worker, mute-tab восстанавливает прежнее значение, устранена гонка «заглушить остальные», панель и блокировки следуют за активной вкладкой, звук восстанавливается на 100%. Mobile: исправлены ошибка шлюза, восстановление истории из облака, обновления состояния из фона, запуск Gateway в режиме APP ID, поле токена, кнопка диагностики, обновление без APK, уведомление при выключенной передаче. Сайт: восстановлены записи changelog 1.3.113–1.3.122, убраны дубликаты, обновлены ссылки и версии.": "<strong>1.3.123.</strong> Fixed: Spotify theme migration no longer wipes custom CSS edits; music is no longer replaced by a custom card with the same app ID; Discord status reflects real connection; exe version info follows the release version; broken Russian strings, smart pause, tray preset menu, cloud-sync secret whitelist, time/day rules and offline HWID check. Extension: tab volume survives service-worker restart, mute-tab restores the previous volume, mute-others race fixed, side panel and per-site toggles follow the active tab, audio restored at 100%. Mobile: gateway error text, cloud history restore, background-thread Compose state, Gateway in APP ID mode, masked token field, diagnostics button, update without APK, notification when disabled. Site: restored changelog 1.3.113–1.3.122, removed duplicates, fixed links and versions.",
    "<strong>1.3.122.</strong> Исправлено расширение: настройки громкости вкладки больше не переходят на новую вкладку того же сайта и сбрасываются при закрытии вкладки. Боковая панель теперь следует за активной вкладкой.": "<strong>1.3.122.</strong> Fixed the extension: tab volume settings no longer carry over to a new tab of the same site and reset when the tab closes. The side panel now follows the active tab.",
    "<strong>1.3.121.</strong> Встроенные темы Spotify: точка текущей позиции на таймлайне снова видна всегда, а полоска превью не залипает после увода курсора. Сохранённая тема обновляется автоматически при запуске VexCord.": "<strong>1.3.121.</strong> Built-in Spotify themes: the playback-position dot is visible again at all times, while the hover preview bar no longer sticks after the cursor leaves. Saved themes refresh automatically on VexCord startup.",
    "<strong>1.3.120.</strong> Исправлены встроенные темы Spotify: hover-индикатор таймлайна больше не залипает после увода курсора, скруглённые панели и карточки больше не имеют кривых углов.": "<strong>1.3.120.</strong> Fixed built-in Spotify themes: the timeline hover indicator no longer stays after the cursor leaves, and rounded panels and cards no longer have crooked corners.",
    "<strong>1.3.119.</strong> Исправлено: после перезапуска Discord активность больше не пропадает до перезапуска VexCord. Воркеры сами переподключаются к новому IPC-каналу и повторно отправляют карточки.": "<strong>1.3.119.</strong> Fixed: activities no longer disappear after restarting Discord until VexCord is restarted. Workers automatically reconnect to the new IPC pipe and resend cards.",
    "<strong>1.3.118.</strong> Исправлено: кастомные активности и музыка теперь отображаются одновременно. Каждая активность отправляется отдельным процессом, поэтому Discord больше не перезаписывает карточки; ошибочное ограничение в две активности убрано.": "<strong>1.3.118.</strong> Fixed: custom activities and music now display at the same time. Each activity is sent from its own process, so Discord no longer overwrites cards; the incorrect two-activity limit was removed.",
    "<strong>1.3.117.</strong> Исправлено: при двух включённых кастомных активностях VexCord больше не отправляет свою карточку медиа (Spotify и др.), чтобы кастомные карточки не вытеснялись. Discord всё равно показывает не более двух активностей: если включена нативная интеграция Spotify, оставьте одну кастомную активность.": "<strong>1.3.117.</strong> Fixed: with two custom activities enabled, VexCord no longer sends its own media card (Spotify, etc.) so custom cards are not pushed out. Discord still shows at most two activities at once — if native Spotify integration is active, keep only one custom activity.",
    "<strong>1.3.116.</strong> Исправлено: несколько кастомных активностей теперь отображаются одновременно. Устаревшее поле кастомной активности больше не перезаписывает активности из списка. Добавлено предупреждение: Discord показывает только одну активность каждого типа — используйте разные типы (например, «Играет» и «Смотрит») для двух карточек.": "<strong>1.3.116.</strong> Fixed: multiple custom activities now display at the same time. The legacy custom field no longer overwrites activities from the list. Added a warning: Discord shows only one activity per type — use different types (e.g. Playing and Watching) for two cards.",
    "<strong>1.3.115.</strong> В редакторе кастомной активности снова есть поле ручного ввода Application ID (выберите встроенный или вставьте свой).": "<strong>1.3.115.</strong> Custom activity editor now has a manual Application ID field again (pick a built-in or paste your own).",
    "<strong>1.3.114.</strong> Исправлена настоящая причина пропажи кастомных активностей: пустое поле URL картинки ломало RPC-пакет. Обычные https-ссылки на картинки (включая tenor/gif) поддерживаются и отображаются.": "<strong>1.3.114.</strong> Fixed the real cause of missing custom activities: an empty large image URL field broke the RPC payload. Normal https image links (including tenor/gif) are supported and displayed.",
    "<strong>1.3.113.</strong> Исправлено: кастомные активности больше не пропадают из-за некорректных полей. Некорректные значения картинок пропускаются, и активность всё равно отображается. Пустые поля также обрабатываются безопасно.": "<strong>1.3.113.</strong> Fixed: custom activities no longer disappear because of invalid fields. Invalid image values are skipped and the activity still shows. Empty fields are also handled safely.",
    "<strong>1.3.112.</strong> Добавлены готовые одобренные Application ID (VexCord, CustomRP, YouTube Music) — активности с ними отображаются сразу. Свой ID можно вставить по-прежнему, но Discord показывает только одобренные приложения.": "<strong>1.3.112.</strong> Built-in approved Application IDs (VexCord, CustomRP, YouTube Music) display immediately. Custom IDs still work only if approved by Discord.",
    // ─── Редизайн 2.0 сайта (v1.3.161) ───────────────────────────────────
    "Локально": "Local",
    "Без токенов": "No tokens",
    "громкость вкладки": "tab volume",
    "тем оформления": "themes",
    "телеметрии": "telemetry",
    "платформы": "platforms",
    "СИГНАЛ АКТИВНОСТИ": "ACTIVITY SIGNAL",
    "Spotify · играет": "Spotify · playing",
    "YouTube · смотрит": "YouTube · watching",
    "Twitch · стрим": "Twitch · stream",
    "FunPay · сайт": "FunPay · site",
    "VexCord · локально": "VexCord · local",
    "Discord · RPC": "Discord · RPC",
    "СЕЙЧАС ИГРАЕТ": "NOW PLAYING",
    "2 АКТИВНОСТИ": "2 ACTIVITIES",
    "БЕЗ ТЕЛЕМЕТРИИ": "NO TELEMETRY",
    "Скачать на Android": "Download for Android",
    "Архив · распаковать и запустить": "Archive · extract and run",
    "APK · установить вручную": "APK · install manually",
    "Расширение · Opera Add-ons": "Extension · Opera Add-ons",
    "навсегда · без подписки": "forever · no subscription",
    "Кнопка RPC со своим текстом": "RPC button with custom text",
    "Темы Spotify и свой CSS": "Spotify themes and custom CSS",
    "Безлимит кастомных активностей": "Unlimited custom activities",
    "Облачная синхронизация": "Cloud sync",
    "Приоритетная поддержка": "Priority support",
  };

  const ATTR_EN = {
    "VexCord — Discord Rich Presence для Windows":
      "VexCord — Discord Rich Presence for Windows",
    "VexCord — конфиденциальность": "VexCord — privacy",
    "VexCord — история версий": "VexCord — version history",
    "VexCord — публичная оферта": "VexCord — public offer",
    "VexCord — Windows-приложение и браузерное расширение для Discord Rich Presence: музыка, видео, сайты и окна программ в одном статусе.":
      "VexCord — Windows app and browser extension for Discord Rich Presence: music, video, sites and app windows in one status.",
    "Всё, что ты слушаешь и смотришь — в статусе Discord. Музыка, видео, сайты и окна программ одновременно.":
      "Everything you listen to and watch — in your Discord status. Music, video, sites and app windows at once.",
  };

  let lang = "ru";
  try {
    lang = localStorage.getItem("vexcord-lang") === "en" ? "en" : "ru";
  } catch (_error) {
    lang = "ru";
  }

  function translatePage() {
    document.documentElement.lang = lang;
    for (const element of document.body.querySelectorAll("*")) {
      // Пропускаем только потомков уже переведённого элемента, но не сам
      // элемент: иначе он никогда не восстановится при возврате на RU.
      const parent = element.parentElement;
      if (parent && parent.closest("[data-i18n-done]")) continue;
      if (element._vexHtml === undefined) element._vexHtml = element.innerHTML;
      const key = element._vexHtml.replace(/\s+/g, " ").trim();
      if (lang === "en" && SITE_EN[key]) {
        element.innerHTML = SITE_EN[key];
        element.setAttribute("data-i18n-done", "");
      } else if (lang === "ru" && element.hasAttribute("data-i18n-done")) {
        element.innerHTML = element._vexHtml;
        element.removeAttribute("data-i18n-done");
      }
    }
    if (document._vexTitle === undefined) document._vexTitle = document.title;
    document.title =
      lang === "en" ? ATTR_EN[document._vexTitle] || document._vexTitle : document._vexTitle;
    for (const element of document.querySelectorAll("meta[name='description'],meta[property='og:title'],meta[property='og:description']")) {
      if (element._vexContent === undefined) element._vexContent = element.getAttribute("content") || "";
      element.setAttribute(
        "content",
        lang === "en" ? ATTR_EN[element._vexContent] || element._vexContent : element._vexContent
      );
    }
    const ruButton = document.getElementById("lang-ru");
    const enButton = document.getElementById("lang-en");
    if (ruButton) ruButton.classList.toggle("active", lang === "ru");
    if (enButton) enButton.classList.toggle("active", lang === "en");
  }

  translatePage();

  function setLanguage(next) {
    if (lang === next) return;
    lang = next;
    try {
      localStorage.setItem("vexcord-lang", lang);
    } catch (_error) {
      /* приватный режим — просто не сохраняем */
    }
    translatePage();
    renderThemes();
    renderExtensionHint();
    // Динамические блоки (тур) перерисовывают свои тексты сами.
    document.dispatchEvent(new CustomEvent("vexcord-lang"));
  }

  const ruButton = document.getElementById("lang-ru");
  const enButton = document.getElementById("lang-en");
  if (ruButton) ruButton.addEventListener("click", () => setLanguage("ru"));
  if (enButton) enButton.addEventListener("click", () => setLanguage("en"));

  // ─── Темы ──────────────────────────────────────────────────────────────
  const THEMES = [
    { name: "Тёмный", from: "#e2e8f0", to: "#64748b" },
    { name: "Красный", from: "#ff2a4b", to: "#1c080d" },
    { name: "Стекло", from: "#60a5fa", to: "#f472b6" },
    { name: "Зелёный", from: "#1ed760", to: "#091f17" },
    { name: "Кислотный лайм", from: "#a3e635", to: "#141c0c" },
    { name: "Неоновый закат", from: "#fb923c", to: "#260d1f" },
    { name: "Ледяной циан", from: "#38bdf8", to: "#0c2233" },
    { name: "Аметист", from: "#c084fc", to: "#1e0b36" },
  ];

  function renderThemes() {
    const grid = document.getElementById("theme-grid");
    if (!grid) return;
    grid.innerHTML = "";
    for (const theme of THEMES) {
      const tile = document.createElement("div");
      tile.className = "theme";
      const preview = document.createElement("div");
      preview.className = "theme-preview";
      preview.style.setProperty("--tf", theme.from);
      preview.style.setProperty("--tt", theme.to);
      preview.innerHTML =
        '<div class="tp-top"><i></i><i></i><i></i><b>PRESET</b></div>' +
        '<div class="tp-main"><span class="tp-cover"></span><span class="tp-lines"><i></i><i></i><i></i></span></div>' +
        '<div class="tp-bar"><i></i></div>';
      const foot = document.createElement("div");
      foot.className = "theme-foot";
      const swatch = document.createElement("span");
      swatch.className = "theme-swatch";
      swatch.style.background = theme.from;
      const name = document.createElement("span");
      name.className = "theme-name";
      name.textContent = lang === "en" ? SITE_EN[theme.name] || theme.name : theme.name;
      const hex = document.createElement("span");
      hex.className = "theme-hex";
      hex.textContent = String(theme.from).toUpperCase();
      foot.append(swatch, name, hex);
      tile.append(preview, foot);
      grid.append(tile);
    }
  }

  renderThemes();

  // Ссылка на расширение в Opera Add-ons.
  const EXTENSION_URL = "https://addons.opera.com/en/extensions/details/vexcord/";
  const extensionButton = document.getElementById("extension-download");
  const extensionHint = document.getElementById("extension-hint");

  function renderExtensionHint() {
    if (!extensionHint) return;
    extensionHint.textContent = lang === "en"
      ? "Available on Opera Add-ons"
      : "Доступно в Opera Add-ons";
  }

  if (extensionButton) {
    extensionButton.addEventListener("click", () => {
      if (EXTENSION_URL) {
        window.open(EXTENSION_URL, "_blank", "noopener");
      } else if (extensionHint) {
        extensionHint.textContent = lang === "en"
          ? "The link will appear after the browser store publication"
          : "Ссылка появится после публикации в магазине браузера";
      }
    });
  }
  renderExtensionHint();

  const version = "1.3.176";
  for (const id of ["version", "footer-version", "win-version"]) {
    const node = document.getElementById(id);
    if (node) node.textContent = id === "footer-version" ? version : `v${version}`;
  }

  // Кнопки скачивания всегда ведут на самый свежий релиз GitHub.
  // Если API недоступен — остаются зашитые ссылки выше (fallback).
  (function resolveLatestDownloads() {
    const pick = (assets, kind) => {
      const list = Array.isArray(assets) ? assets : [];
      return kind === "win"
        ? list.find((a) => /win11\.zip$/i.test(a.name || ""))
        : list.find((a) => /\.apk$/i.test(a.name || ""));
    };
    fetch("https://api.github.com/repos/nemo-prog/vexcord/releases/latest", {
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("GitHub API"))))
      .then((rel) => {
        const assets = rel.assets || [];
        for (const link of document.querySelectorAll("a[data-download]")) {
          const asset = pick(assets, link.dataset.download);
          if (asset && asset.browser_download_url) link.href = asset.browser_download_url;
        }
        const tag = (rel.tag_name || "").replace(/^v/i, "");
        if (/^\d+\.\d+\.\d+$/.test(tag)) {
          for (const id of ["version", "footer-version", "win-version"]) {
            const node = document.getElementById(id);
            if (node) node.textContent = id === "footer-version" ? tag : `v${tag}`;
          }
        }
      })
      .catch(() => { /* оставляем fallback-ссылки */ });
  })();

  // ─── Анимации ──────────────────────────────────────────────────────────
  // Классы появления ставятся только из JS: без скриптов контент виден
  // всегда, а при reduced motion анимации не включаются вовсе.
  (function setupAnimations() {
    const reduced = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;
    if (reduced) return;

    // Пиксельная «загрузка» один раз за сессию.
    let booted = "1";
    try { booted = sessionStorage.getItem("vex-booted") || ""; } catch (_error) { booted = "1"; }
    if (!booted) {
      try { sessionStorage.setItem("vex-booted", "1"); } catch (_error) { /* ignore */ }
      const boot = document.createElement("div");
      boot.className = "boot";
      boot.setAttribute("aria-hidden", "true");
      const grid = document.createElement("div");
      grid.className = "boot-grid";
      for (let i = 0; i < 9; i += 1) grid.append(document.createElement("i"));
      const text = document.createElement("div");
      text.className = "boot-text";
      text.textContent = "VEXCORD";
      boot.append(grid, text);
      document.body.append(boot);
      window.setTimeout(() => boot.classList.add("done"), 750);
      window.setTimeout(() => boot.remove(), 1150);
    }

    // Подсветка карточки следует за курсором.
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - rect.left + "px");
        card.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);
    const updateBar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
    updateBar();

    if (!("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll(
      "main .section > h2, main .section > .section-lead, main .section > .cards, " +
      "main .section > .steps, main .section > .license, main .section > details, " +
      "main .section > .dl-cards, main .section > .pro-strip, main .section > .faq-grid, " +
      "main .section > .theme-grid, " +
      "main .section > .actions, main .section > .payment-row, main .section > .tour, " +
      ".hero-copy > *, .hero-visual"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );
    targets.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
    // Страховка: если наблюдатель не сработал, показываем всё.
    window.setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((element) => element.classList.add("in"));
    }, 2500);
  })();

  // ─── Шапка 2.0: тень при прокрутке и активный пункт меню ───────────────
  (function setupHeader() {
    const header = document.querySelector(".topbar");
    if (!header) return;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const links = [...document.querySelectorAll(".nav a[href^='#']")];
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;
    const navObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          links.forEach((link) => {
            const active = link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  })();

  // ─── Тур по интерфейсу ────────────────────────────────────────────────
  const TOUR = [
    {
      mock: "now",
      title: ["Сейчас играет", "Now playing"],
      text: [
        "Обложка, трек, источник и прогресс в одном окне. Обновляется само.",
        "Cover, track, source and progress in one window. Updates itself.",
      ],
    },
    {
      mock: "vol",
      title: ["Громкость вкладки", "Tab volume"],
      text: [
        "До 600 %, эквалайзер, буст голоса и басов. Настройки запоминаются для каждого сайта.",
        "Up to 600%, equalizer, voice and bass boost. Settings are remembered per site.",
      ],
    },
    {
      mock: "sleep",
      title: ["Слип-таймер", "Sleep timer"],
      text: [
        "15, 30, 60 или 120 минут. По окончании музыка останавливается сама, отсчёт виден на иконке.",
        "15, 30, 60 or 120 minutes. Music stops by itself, the countdown shows on the icon.",
      ],
    },
    {
      mock: "clean",
      title: ["Очистка", "Cleanup"],
      text: [
        "Реклама, Shorts, спонсорские вставки и трекинг в ссылках — отключается по категориям.",
        "Ads, Shorts, sponsored segments and tracking in links — toggle by category.",
      ],
    },
    {
      mock: "src",
      title: ["Сайты и программы", "Sites and apps"],
      text: [
        "Отдельное правило для каждого источника: Details, State, картинка, таймер и приоритет.",
        "A separate rule per source: Details, State, image, timer and priority.",
      ],
    },
    {
      mock: "phone",
      title: ["Телефон", "Phone"],
      text: [
        "VexCord Mobile: Social SDK или Gateway, история, темы и облачная синхронизация.",
        "VexCord Mobile: Social SDK or Gateway, history, themes and cloud sync.",
      ],
    },
  ];

  (function initTour() {
    const root = document.getElementById("tour");
    if (!root) return;
    const screen = document.getElementById("tour-screen");
    const titleEl = document.getElementById("tour-title");
    const textEl = document.getElementById("tour-text");
    const indexEl = document.getElementById("tour-index");
    const totalEl = document.getElementById("tour-total");
    const dotsEl = document.getElementById("tour-dots");
    const prev = document.getElementById("tour-prev");
    const next = document.getElementById("tour-next");
    const progress = document.getElementById("tour-progress");
    const hudEl = document.getElementById("tour-hud");
    const hudTotal = document.getElementById("tour-hud-total");
    const SLIDE_MS = 6500;
    const reduced = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;
    let current = 0;
    let direction = 1;
    let auto = !reduced;
    let timer = null;
    let startedAt = 0;
    let remaining = SLIDE_MS;

    totalEl.textContent = String(TOUR.length).padStart(2, "0");
    if (hudTotal) hudTotal.textContent = String(TOUR.length).padStart(2, "0");
    TOUR.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "tour-dot";
      dot.setAttribute("aria-label", String(index + 1));
      dot.addEventListener("click", () => {
        auto = false;
        go(index);
      });
      dotsEl.append(dot);
    });

    function render() {
      const slide = TOUR[current];
      const template = document.getElementById("tour-mock-" + slide.mock);
      screen.innerHTML = "";
      if (template) screen.append(template.content.cloneNode(true));
      titleEl.textContent = slide.title[lang === "en" ? 1 : 0];
      textEl.textContent = slide.text[lang === "en" ? 1 : 0];
      indexEl.textContent = String(current + 1).padStart(2, "0");
      if (hudEl) hudEl.textContent = String(current + 1).padStart(2, "0");
      [...dotsEl.children].forEach((dot, index) =>
        dot.classList.toggle("active", index === current)
      );
      prev.setAttribute("aria-label", lang === "en" ? "Previous" : "Назад");
      next.setAttribute("aria-label", lang === "en" ? "Next" : "Вперёд");
      const cls = direction > 0 ? "tour-anim-in" : "tour-anim-in-back";
      for (const element of [screen, titleEl, textEl]) {
        element.classList.remove("tour-anim-in", "tour-anim-in-back");
        void element.offsetWidth;
        element.classList.add(cls);
      }
    }

    function go(index) {
      direction = index >= current ? 1 : -1;
      current = (index + TOUR.length) % TOUR.length;
      render();
      if (auto) arm();
    }

    function arm() {
      clearTimeout(timer);
      remaining = SLIDE_MS;
      startedAt = Date.now();
      progress.style.animation = "none";
      void progress.offsetWidth;
      progress.style.animation = `tourProgress ${SLIDE_MS}ms linear forwards`;
      timer = setTimeout(() => go(current + 1), SLIDE_MS);
    }

    prev.addEventListener("click", () => {
      auto = false;
      go(current - 1);
    });
    next.addEventListener("click", () => {
      auto = false;
      go(current + 1);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((event.target && event.target.tagName) || "")) return;
      const rect = root.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return;
      event.preventDefault();
      auto = false;
      go(current + (event.key === "ArrowRight" ? 1 : -1));
    });
    root.addEventListener("mouseenter", () => {
      if (!auto) return;
      clearTimeout(timer);
      progress.style.animationPlayState = "paused";
      remaining -= Date.now() - startedAt;
    });
    root.addEventListener("mouseleave", () => {
      if (!auto) return;
      startedAt = Date.now();
      progress.style.animationPlayState = "running";
      clearTimeout(timer);
      timer = setTimeout(() => go(current + 1), Math.max(800, remaining));
    });
    document.addEventListener("vexcord-lang", render);

    render();
    if (auto) arm();
  })();
})();
