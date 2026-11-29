# VexCord Site

Статический сайт проекта VexCord.

## Текущее состояние

- Локальная папка: `C:\soundcast\vexcord-site`
- Репозиторий: `nemo-prog/vexcord` (приватный)
- Remote: `https://github.com/nemo-prog/vexcord.git`
- GitHub Pages: **выключен** (для приватного репозитория на бесплатном плане недоступен)

## Как опубликовать позже

1. В GitHub открой `nemo-prog/vexcord` → **Settings → General → Change visibility** → сделай репозиторий **Public**.
   На бесплатном плане GitHub Pages работает только с публичными репозиториями; на платном можно оставить приватным.
2. Зайди в **Settings → Pages**.
3. В разделе **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main`, папка `/ (root)`
4. Нажми **Save**. Через 1–2 минуты сайт будет доступен по адресу:

```text
https://nemo-prog.github.io/vexcord/
```

## Обновление

После изменений в `index.html`, `styles.css` или `script.js` сделай коммит и Push в GitHub Desktop. Если Pages включён, сайт обновится автоматически.
