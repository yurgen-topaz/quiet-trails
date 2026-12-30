# Состояние проекта

GitHub Pages включён, стартовая страница проверена пользователем. 0.1.0-alpha: модульный прототип Phaser 3.90.0, временная графика, движение, прыжок, мультитач, камера, платформы, 8 находок, возврат после падения. Код опубликован в main; фактическое прохождение и публикация новой версии ещё не проверены. Следующий шаг: тестирование на смартфоне. Vite, Capacitor и CI пока не настроены; Phaser загружается с CDN.

## Проверка
Пользователь подтвердил, что 0.1.0-alpha работает как надо на смартфоне. Подробные результаты отдельных тестов не предоставлены. Следующий этап: уточнение управления, физики и базовых механик, настройка автоматических проверок.

## 0.2.0-alpha
Добавлены ускорение и торможение, переменная высота прыжка, взаимодействие, контрольная точка, локальное сохранение находок и пауза. Пользователь подтвердил работоспособность на смартфоне. Отдельные тесты не задокументированы. Остаются: камера, рельеф, настройки, CI, Vite, графика.

## 0.3.0-alpha
Пользователь подтвердил нормальную работу движения, прыжков и камеры. На скриншоте видны сохраненные 8/8 находок, боковые полосы, крупные кнопки и мелкий персонаж. Следующий этап: адаптивный экран, масштаб камеры, компактные кнопки и художественные ресурсы.

## 0.4.0-alpha
Промежуточная версия отображалась на записи экрана пользователя. Добавлены автоматические проверки JavaScript и тесты сохранений. Итоговый запуск и CI ожидают подтверждения. Финальные художественные ресурсы остаются в работе.

Пользователь прислал скриншот успешного запуска 0.4.0-alpha с 8/8 находок. Результаты CI: [{"name":"JavaScript checks","status":"completed","conclusion":"success"}]

## Ограничение по дому
По указанию пользователя интерьер дома, мебель и планировку не менять до получения фотографий-референсов. Продолжать развитие леса и остальных механик.

## Получен примерный видеореференс интерьера
Спальня: низкая кровать, светлые узорчатые обои, деревянный пол, тюль, гирлянда, шкаф. Прихожая: бежевые стены, тёмные дверные проёмы. Кухня: деревянный гарнитур с бежевыми фасадами, стол у окна, светлые шторы. Ванная: душевая кабина. Тёплое освещение. Предложение: связанные помещения с видом сбоку в пиксель-арте; точная планировка не установлена. Видео является примерным ориентиром; реализацию интерьера пока не начинать без согласования.

Дом: направление уютного магического реализма, современная мебель по видеореференсу, растения, гирлянды, мягкое волшебное освещение. Интерьер отложен до 0.6.0-alpha. Расширенный лес подтверждён пользователем. Коллекция, отдых и цикл освещения добавлены, требуют проверки.

## 0.5.0-alpha release
User confirmed collection, inventory and rest. Lighting test completed, four-minute cycle restored. JavaScript checks passed. Persistence across reload not separately confirmed. Next: home interior 0.6.0-alpha.

0.6.0-alpha: по указанию пользователя ванная заменена кладовой. Планировка: спальня, прихожая, кухня, кладовая.

0.6.0-alpha candidate: four rooms detailed, home checkpoint confirmed by user video, furniture actions implemented (idle rest/tea, light toggle, read-only chest). Awaiting phone test of furniture and final room art. Storage transfers and dedicated pose animations deferred.

## 0.6.0-alpha
Four-room home (bedroom, hall, kitchen, pantry), automatic home checkpoint, decorative animations, rest, tea, light switch and read-only chest. User confirmed rest and tea; home checkpoint previously verified on phone. CI passed. Dedicated poses, storage transfers and visual refinement deferred.

## 0.7.0-alpha candidate
Implemented refined procedural character and rest sprites, distance-driven walk, interior and forest polish, four-minute colored daylight, fireflies, grass sway and three-minute forest weather. CI passed before final optimization. Phone verification pending for latest effects and regression checks. Art remains provisional; no final sprites or audio yet.

## Stable 0.7.0-alpha
Phone testing confirmed gameplay and atmospheric effects. CI run 92 passed. Normal cycles restored; crescent moon visual not yet confirmed. Next proposed milestone: exploration expansion.

## 0.8.0-alpha — prototype expansion
Current work is a technical prototype, not final game art or story. World topology module defines home, forest, grove and cave with bidirectional routes. New scenes and runtime transitions are pending. Future gameplay systems, narrative and final art will be designed separately.


## 0.8.0-alpha — За горизонтом
Грибная роща и кристальная пещера, двусторонние переходы, отдельные точки сохранения, 12 региональных находок и 2 секрета, природные платформы, места отдыха. Пользователь подтвердил отдых, секреты и восстановление позиции на телефоне. Графика прототипная; полноценные скрытые маршруты и художественная доработка отложены.


### 0.9.0-alpha candidate
Inventory, chest, garden, renewable crops, optional watering, cooking and dining implemented. Growth currently 30 seconds for testing. Save lifecycle regression added; final device checks pending. Food uses existing tea pose; art remains provisional.

## 0.9.0-alpha — дополнительная полировка
Улучшены переключение меню, прокрутка сундука, сброс управления, оформление сада, бабочки, светлячки, трава и освещение. Снижена частота обновления декоративных эффектов и проверки роста. CI run 202 passed before final recipe validation patch. Phone regression pending. Known limitations: procedural art, shared dining pose, separate scene clocks, finite wild cooking ingredients, 30-second test growth. No measured FPS improvement yet. Release tag/branch pending user verification.

## 0.9.0-alpha — закрепление
Пользователь подтвердил повторное открытие меню сидя. CI 206 passed. Основные механики проверены по сообщениям и видео; полный повторный тест сохранений на устройстве не подтверждён. Рост 30 секунд оставлен для прототипа. Следующий этап — проектирование 0.10.0-alpha.
