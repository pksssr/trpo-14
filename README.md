# Практическая работа №13 — переход на Composition API

## Результат

Каталог элементов на Vue 3 Composition API и `<script setup>`. Работа функционально продолжает практику 12, но использует `ref`, `computed`, `onMounted`, `defineProps` и `defineEmits`. Общая логика состояния и операций вынесена в `src/composables/useItems.js`.

## Запуск и проверка

Требуется Node.js 20.19+ или 22.12+.

```bash
npm install
npm run dev
npm test
npm run build
```

Откройте `http://localhost:5173`.

## Dataset

`items.json` содержит исходные записи, `migration_map.csv` — карту переноса API, `edge_cases.json` — пустой список и запись без необязательного поля. Все три файла находятся в `src/data` и реально используются приложением или тестами.

## Архитектура

- `useItems` — загрузка, реактивные значения, computed-фильтр и методы изменения коллекции.
- `StatusFilters` — controlled inputs и события `update:modelValue` / `update:query`.
- `ElementList` и `ElementCard` — вывод через props и события toggle/remove.
- `items.js` — нормализация и чистая функция фильтрации.

## Результат миграции

| Фрагмент собственного приложения | Options API (практика 12) | Composition API (практика 13) |
| --- | --- | --- |
| Состояние коллекции | `data() { return { items: [] } }` | `const items = ref([])` внутри `useItems` |
| Производный список | `computed.visibleItems()` | `computed(() => filterItems(...))` |
| Инициализация | `mounted()` | `onMounted()` в composable |
| Действия пользователя | `methods.addItem / removeItem` | функции `addItem / removeItem` |
| Контракт карточки | `props` и `this.$emit(...)` | `defineProps` и `defineEmits` |

## Зачем нужен composable

`useItems` группирует связанную stateful-логику: загрузку исходного набора, поиск, фильтр, вычисляемые счётчики и операции над коллекцией. Компоненты получают состояние и функции, но не знают, где лежат JSON-файлы. Механический перенос всего приложения в один `setup` оставил бы компонент перегруженным и смешал бы хранение данных, правила фильтрации и разметку. Поэтому `App.vue` только связывает дочерние компоненты и composable.

## Проверки

- [x] Список из dataset отображается.
- [x] Поиск и фильтры обновляют результат.
- [x] Добавление проверяет обязательное название.
- [x] Статус можно переключить и запись удалить.
- [x] Пустой массив приводит к empty state.
- [x] Отсутствующий title нормализуется безопасно.
- [x] Props не мутируются в дочерних компонентах.
- [x] В цикле используется стабильный id.
- [x] `npm test` проходит.
- [x] `npm run build` создаёт production-сборку.
