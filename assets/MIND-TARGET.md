# Target image и `default.mind`

## Готовый файл в репозитории

В [target/default.mind](target/default.mind) лежит **официальный пример MindAR** (карта из их репо), в пару к нему — [target/card.png](target/card.png). Для трекинга наведи камеру на **эту же** картинку (распечатай `card.png` или открой на экране).

Залей `default.mind` в бакет **mind** и выставь `EXPO_PUBLIC_DEFAULT_MIND_URL` (или выполни `npm run upload:mind` из корня репозитория, см. [docs/SETUP-SUPABASE-CLI.md](../docs/SETUP-SUPABASE-CLI.md)).

## Свой target

1. Выбери **одно** чёткое изображение (хороший контраст).
2. Открой [Image Targets Compiler](https://hiukim.github.io/mind-ar-js-doc/tools/compile/), загрузи изображение, скачай `.mind`.
3. Переименуй в `default.mind`, замени файл в `assets/target/`, снова залей в Storage и обнови URL в `mobile/.env`.

**Демо:** используй **то же** изображение, с которого собран `.mind`.
