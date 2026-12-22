<p align="center">
  <a href="https://nestjs.com/"><img src="https://nestjs.com/img/logo-small.svg" width="88" alt="NestJS" /></a>
</p>

<h1 align="center">Bloggers API</h1>

<p align="center">Серверное приложение для работы с постами и реакциями пользователей</p>

<p align="center">
  <a href="https://docs.nestjs.com/"><img src="https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=white" alt="NestJS" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://pnpm.io/"><img src="https://img.shields.io/badge/pnpm-F69220?logo=pnpm&logoColor=white" alt="pnpm" /></a>
</p>

<p align="center">
  <a href="#start">Быстрый старт</a> ·
  <a href="#tests">Тестирование</a> ·
  <a href="#posts">Команды Nest CLI</a> ·
  <a href="#deploy">Развёртывание</a>
</p>

<a id="start"></a>

## Быстрый старт

Для работы с проектом необходимы Node.js и pnpm. Все команды выполняются из корневого каталога проекта.

```bash
pnpm install
pnpm run start:dev
```

В режиме разработки приложение автоматически перезапускается при изменении исходного кода. Для однократного запуска без отслеживания изменений используется команда `pnpm run start`.

<a id="tests"></a>

## Тестирование

| Команда | Назначение |
|---|---|
| `pnpm run test` | Запуск модульных тестов |
| `pnpm run test:e2e` | Запуск сквозных тестов API |
| `pnpm run test:cov` | Запуск тестов с формированием отчёта о покрытии кода |

<a id="posts"></a>

## Команды Nest CLI для модуля Posts

Команды приведены в порядке создания компонентов. Пути указаны для стандартной конфигурации с `sourceRoot: "src"`. Для каждого компонента представлены две равнозначные формы команды. Достаточно выполнить одну из них.

> Если компонент уже существует, соответствующий шаг следует пропустить. Для запуска локальной версии CLI вместо `nest` используется `pnpm exec nest`.

### 1. Модуль постов

```bash
nest g mo posts
```

**Полная форма** · `nest generate module posts`  
**Файл** · `src/posts/posts.module.ts`

Команда создаёт класс `PostsModule` и добавляет его в массив `imports` родительского модуля. В стандартной структуре проекта родительским модулем является `AppModule`. Модуль создаётся первым, чтобы Nest CLI мог зарегистрировать в нём контроллер и сервисы.

### 2. Контроллер постов

```bash
nest g co posts/api/posts --flat --no-spec
```

**Полная форма** · `nest generate controller posts/api/posts --flat --no-spec`  
**Файл** · `src/posts/api/posts.controller.ts`

Команда создаёт класс `PostsController` и регистрирует его в массиве `controllers` модуля `PostsModule`. Контроллер отвечает за обработку HTTP-запросов. Для маршрута `GET /posts` обработчик передаёт параметры пагинации и сортировки в `PostsService.findMany()`.

### 3. Сервис постов

```bash
nest g s posts/application/posts --flat --no-spec
```

**Полная форма** · `nest generate service posts/application/posts --flat --no-spec`  
**Файл** · `src/posts/application/posts.service.ts`

Команда создаёт класс `PostsService` с декоратором `@Injectable()` и регистрирует его в массиве `providers` модуля `PostsModule`. Сервис отвечает за формирование списка постов с учётом пагинации, статуса реакции текущего пользователя (`myStatus`) и последних лайков (`newestLikes`).

### 4. Сервис лайков

```bash
nest g s posts/application/post-likes --flat --no-spec
```

**Полная форма** · `nest generate service posts/application/post-likes --flat --no-spec`  
**Файл** · `src/posts/application/post-likes.service.ts`

Команда создаёт класс `PostLikesService` с декоратором `@Injectable()` и регистрирует его в массиве `providers` модуля `PostsModule`. Метод `getNewestLikes(postId)` предназначен для получения трёх последних лайков поста и сопоставления их с логинами пользователей.

### 5. Репозиторий чтения

```bash
nest g cl posts/repositories/posts-query.repository --flat --no-spec
```

**Полная форма** · `nest generate class posts/repositories/posts-query.repository --flat --no-spec`  
**Файл** · `src/posts/repositories/posts-query.repository.ts`

Команда создаёт класс `PostsQueryRepository`. Репозиторий предназначен для выборки постов (`find()`), подсчёта записей (`count()`) и получения реакции пользователя на конкретный пост (`findLikeByUserAndPost()`).

### 6. Репозиторий записи

```bash
nest g cl posts/repositories/posts-command.repository --flat --no-spec
```

**Полная форма** · `nest generate class posts/repositories/posts-command.repository --flat --no-spec`  
**Файл** · `src/posts/repositories/posts-command.repository.ts`

Команда создаёт класс `PostsCommandRepository`. Репозиторий предназначен для создания, обновления и удаления постов (`create()`, `update()`, `delete()`), а также для изменения статуса реакции пользователя (`setLikeStatus()`).

### Регистрация зависимостей

| Компонент | Место регистрации | Способ регистрации |
|---|---|---|
| `PostsModule` | `AppModule.imports` | Автоматически |
| `PostsController` | `PostsModule.controllers` | Автоматически |
| `PostsService`, `PostLikesService` | `PostsModule.providers` | Автоматически |
| `PostsQueryRepository`, `PostsCommandRepository` | `PostsModule.providers` | Вручную |

Генератор `class` создаёт пустой класс. Для внедрения репозиториев через конструктор необходимо добавить к каждому классу декоратор `@Injectable()` и зарегистрировать оба класса в `providers` модуля `PostsModule`.

Обработчики маршрутов, методы сервисов и репозиториев, а также зависимости в конструкторах реализуются отдельно после генерации файлов.

### Параметры генерации

| Параметр | Действие |
|---|---|
| `--flat` | Создаёт файл в указанном каталоге без дополнительной вложенной папки |
| `--no-spec` | Отключает создание файла тестов `.spec.ts` для компонента |
| `--dry-run` | Показывает планируемые изменения без записи файлов на диск |

[Справочник команд Nest CLI](https://docs.nestjs.com/cli/usages)

<a id="deploy"></a>

## Развёртывание

### Сборка и запуск в рабочем окружении

```bash
pnpm run build
pnpm run start:prod
```

### Публикация через Mau

Для развёртывания приложения в AWS через [Mau](https://mau.nestjs.com/) доступны следующие команды.

```bash
pnpm add -g @nestjs/mau
mau deploy
```

[Рекомендации NestJS по развёртыванию](https://docs.nestjs.com/deployment)
