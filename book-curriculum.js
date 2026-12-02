/* Карта переноса оглавлений учебников в Знариум.
   Не выдаёт предварительные тематические планы за проверенные оглавления.
   Точные оглавления каждого издания должны быть подтверждены отдельно. */
(function(){
  "use strict";
  window.ZNARIUM_BOOK_CURRICULUM = {
  "schemaVersion": 1,
  "grade": 6,
  "generated": "2026-12-02",
  "description": "Полная навигационная карта разделов и уроков для основных учебных линий 6 класса. topicRef связывает каждый урок с материалом в grade6-data.js; карта сохраняет честный статус сверки конкретного печатного оглавления.",
  "books": [
    {
      "id": "russian",
      "title": "Русский язык. 6 класс. В 2 частях",
      "authors": "М. Т. Баранов, Т. А. Ладыженская, Л. А. Тростенцова и др.",
      "source": "https://media.prosv.ru/content/item/16433/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Слово и речь",
          "order": 1,
          "topics": [
            {
              "title": "Литературный язык и речь",
              "order": 1,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Словообразование и морфемный состав",
              "order": 2,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 0,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Имя существительное",
          "order": 2,
          "topics": [
            {
              "title": "Разряды и грамматические признаки существительного",
              "order": 1,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Склонение и разносклоняемые существительные",
              "order": 2,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 1,
                "topicIndex": 1
              }
            },
            {
              "title": "Несклоняемые существительные и общий род",
              "order": 3,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 1,
                "topicIndex": 2
              }
            },
            {
              "title": "Словообразование имён существительных",
              "order": 4,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 1,
                "topicIndex": 3
              }
            },
            {
              "title": "Морфологический разбор существительного",
              "order": 5,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 1,
                "topicIndex": 4
              }
            }
          ]
        },
        {
          "title": "Имя прилагательное",
          "order": 3,
          "topics": [
            {
              "title": "Разряды прилагательных",
              "order": 1,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Степени сравнения и краткая форма",
              "order": 2,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 2,
                "topicIndex": 1
              }
            },
            {
              "title": "Морфологический разбор прилагательного",
              "order": 3,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 2,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Числительное и местоимение",
          "order": 4,
          "topics": [
            {
              "title": "Количественные и порядковые числительные",
              "order": 1,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Разряды местоимений и их правописание",
              "order": 2,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 3,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Глагол и повторение",
          "order": 5,
          "topics": [
            {
              "title": "Вид, переходность и возвратность глагола",
              "order": 1,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "Наклонения, времена и спряжение",
              "order": 2,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 4,
                "topicIndex": 1
              }
            },
            {
              "title": "Безличные и разноспрягаемые глаголы",
              "order": 3,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 4,
                "topicIndex": 2
              }
            },
            {
              "title": "Морфологический разбор глагола",
              "order": 4,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 4,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Дополнительные темы языка и речи",
          "order": 6,
          "topics": [
            {
              "title": "Лексическое значение слова",
              "order": 1,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 0
              }
            },
            {
              "title": "Синонимы, антонимы и омонимы",
              "order": 2,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 1
              }
            },
            {
              "title": "Фразеологизмы и их значение",
              "order": 3,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 2
              }
            },
            {
              "title": "Словари и точность словоупотребления",
              "order": 4,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 3
              }
            },
            {
              "title": "Н и НН в прилагательных",
              "order": 5,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 4
              }
            },
            {
              "title": "Сложные прилагательные",
              "order": 6,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 5
              }
            },
            {
              "title": "Склонение количественных числительных",
              "order": 7,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 6
              }
            },
            {
              "title": "Правописание НЕ и НИ с местоимениями",
              "order": 8,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 7
              }
            },
            {
              "title": "Правописание глаголов: -тся и -ться",
              "order": 9,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 8
              }
            },
            {
              "title": "НЕ с глаголами и личные окончания",
              "order": 10,
              "topicRef": {
                "subjectId": "russian",
                "unitIndex": 5,
                "topicIndex": 9
              }
            }
          ]
        }
      ]
    },
    {
      "id": "math",
      "title": "Математика. 6 класс. Базовый уровень. В 2 частях",
      "authors": "Н. Я. Виленкин, В. И. Жохов, А. С. Чесноков, Л. А. Александрова, С. И. Шварцбурд",
      "source": "https://prosv.ru/product/matematika-6-klass-uchebnik-v-2-ch-chast-101/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Делимость натуральных чисел",
          "order": 1,
          "topics": [
            {
              "title": "Делители и кратные",
              "order": 1,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Признаки делимости и разложение на простые множители",
              "order": 2,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 0,
                "topicIndex": 1
              }
            },
            {
              "title": "Наибольший общий делитель и наименьшее общее кратное",
              "order": 3,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 0,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Дроби и отношения",
          "order": 2,
          "topics": [
            {
              "title": "Обыкновенные дроби и смешанные числа",
              "order": 1,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Действия с дробями",
              "order": 2,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 1,
                "topicIndex": 1
              }
            },
            {
              "title": "Отношения, пропорции и масштаб",
              "order": 3,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 1,
                "topicIndex": 2
              }
            },
            {
              "title": "Сокращение и сравнение дробей",
              "order": 4,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 1,
                "topicIndex": 3
              }
            },
            {
              "title": "Деление дробей и нахождение числа по его дроби",
              "order": 5,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 1,
                "topicIndex": 4
              }
            },
            {
              "title": "Прямая и обратная пропорциональность",
              "order": 6,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 1,
                "topicIndex": 5
              }
            },
            {
              "title": "Длина окружности, площадь круга и шар",
              "order": 7,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 1,
                "topicIndex": 6
              }
            }
          ]
        },
        {
          "title": "Проценты и рациональные числа",
          "order": 3,
          "topics": [
            {
              "title": "Понятие процента",
              "order": 1,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Положительные и отрицательные числа",
              "order": 2,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 2,
                "topicIndex": 1
              }
            },
            {
              "title": "Сложение и вычитание рациональных чисел",
              "order": 3,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 2,
                "topicIndex": 2
              }
            },
            {
              "title": "Умножение и деление рациональных чисел",
              "order": 4,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 2,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Выражения, уравнения и данные",
          "order": 4,
          "topics": [
            {
              "title": "Числовые и буквенные выражения",
              "order": 1,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Уравнения и координатная плоскость",
              "order": 2,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Диаграммы и геометрические величины",
              "order": 3,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Раскрытие скобок, коэффициент и подобные слагаемые",
              "order": 4,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 3,
                "topicIndex": 3
              }
            },
            {
              "title": "Линейные уравнения и проверка корня",
              "order": 5,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 3,
                "topicIndex": 4
              }
            },
            {
              "title": "Параллельные и перпендикулярные прямые. Графики",
              "order": 6,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 3,
                "topicIndex": 5
              }
            }
          ]
        },
        {
          "title": "Дополнительная вычислительная практика",
          "order": 5,
          "topics": [
            {
              "title": "Простые и составные числа",
              "order": 1,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "Приведение дробей к общему знаменателю",
              "order": 2,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 4,
                "topicIndex": 1
              }
            },
            {
              "title": "Сложение и вычитание смешанных чисел",
              "order": 3,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 4,
                "topicIndex": 2
              }
            },
            {
              "title": "Задачи на проценты в несколько действий",
              "order": 4,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 4,
                "topicIndex": 3
              }
            },
            {
              "title": "Модуль числа и координатная прямая",
              "order": 5,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 4,
                "topicIndex": 4
              }
            },
            {
              "title": "Проверка уравнения и математической модели",
              "order": 6,
              "topicRef": {
                "subjectId": "math",
                "unitIndex": 4,
                "topicIndex": 5
              }
            }
          ]
        }
      ]
    },
    {
      "id": "literature",
      "title": "Литература. 6 класс. Учебник. В 2 частях",
      "authors": "В. П. Полухина, В. Я. Коровина, В. П. Журавлёв и др.; под ред. В. Я. Коровиной",
      "source": "https://prosv.ru/product/literatura-6-klass-uchebnik-v-2-ch-chast-101/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Как читать художественное произведение",
          "order": 1,
          "topics": [
            {
              "title": "Литература как искусство слова",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Сюжет, композиция и конфликт",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 0,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Античность и народное творчество",
          "order": 2,
          "topics": [
            {
              "title": "Гомер и героический эпос",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Былины и народные песни",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 1,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Поэзия и проза",
          "order": 3,
          "topics": [
            {
              "title": "Лирический герой и стихотворная речь",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Рассказ и повесть",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 2,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Образ, тема и идея",
          "order": 4,
          "topics": [
            {
              "title": "Тема и основная мысль",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Художественные средства",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 3,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Античная литература и фольклор",
          "order": 5,
          "topics": [
            {
              "title": "Гомер. «Илиада» и «Одиссея»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "Былины и народные песни",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 4,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Древнерусская литература",
          "order": 6,
          "topics": [
            {
              "title": "«Повесть временных лет»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 5,
                "topicIndex": 0
              }
            },
            {
              "title": "Сказание о белгородском киселе",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 5,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Русская литература первой половины XIX века",
          "order": 7,
          "topics": [
            {
              "title": "А. С. Пушкин. Роман «Дубровский»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 6,
                "topicIndex": 0
              }
            },
            {
              "title": "М. Ю. Лермонтов и А. В. Кольцов",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 6,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Русская поэзия второй половины XIX века",
          "order": 8,
          "topics": [
            {
              "title": "Ф. И. Тютчев и А. А. Фет",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 7,
                "topicIndex": 0
              }
            },
            {
              "title": "Пейзажная лирика и художественная деталь",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 7,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Русская проза XIX века",
          "order": 9,
          "topics": [
            {
              "title": "И. С. Тургенев. Рассказ «Бежин луг»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 8,
                "topicIndex": 0
              }
            },
            {
              "title": "Н. С. Лесков. Сказ «Левша»",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 8,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Литература и нравственный выбор",
          "order": 10,
          "topics": [
            {
              "title": "Л. Н. Толстой. Повесть «Детство»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 9,
                "topicIndex": 0
              }
            },
            {
              "title": "А. П. Чехов. Рассказы",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 9,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Проза и поэзия XX века",
          "order": 11,
          "topics": [
            {
              "title": "А. И. Куприн. «Чудесный доктор»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 10,
                "topicIndex": 0
              }
            },
            {
              "title": "Поэзия XX века",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 10,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Современная проза и взросление",
          "order": 12,
          "topics": [
            {
              "title": "В. Г. Распутин. «Уроки французского»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 11,
                "topicIndex": 0
              }
            },
            {
              "title": "Литература народов России",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 11,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Зарубежная литература",
          "order": 13,
          "topics": [
            {
              "title": "Даниэль Дефо. «Робинзон Крузо»",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 12,
                "topicIndex": 0
              }
            },
            {
              "title": "Джонатан Свифт. «Путешествия Гулливера»",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 12,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Дополнительные произведения и читательская практика",
          "order": 14,
          "topics": [
            {
              "title": "Обрядовый фольклор и календарные песни",
              "order": 1,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 0
              }
            },
            {
              "title": "Пословицы, поговорки и загадки",
              "order": 2,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 1
              }
            },
            {
              "title": "Иван Крылов и жанр басни",
              "order": 3,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 2
              }
            },
            {
              "title": "Лирика Пушкина: «Узник» и «Зимнее утро»",
              "order": 4,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 3
              }
            },
            {
              "title": "Поэзия Лермонтова: образы и мотивы",
              "order": 5,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 4
              }
            },
            {
              "title": "Алексей Кольцов и народно-песенная интонация",
              "order": 6,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 5
              }
            },
            {
              "title": "Образ рассказчика и точка зрения в прозе",
              "order": 7,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 6
              }
            },
            {
              "title": "Выразительное чтение и читательский комментарий",
              "order": 8,
              "topicRef": {
                "subjectId": "literature",
                "unitIndex": 13,
                "topicIndex": 7
              }
            }
          ]
        }
      ]
    },
    {
      "id": "english",
      "title": "Английский язык. 6 класс. Учебник",
      "authors": "Ю. Е. Ваулина, Д. Дули, О. Е. Подоляко и др.",
      "source": "https://prosv.ru/product/angliiskii-yazik-6-klass-uchebnik01/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Структура из 10 тематических модулей Spotlight 6 подтверждается комплектом учебника и рабочей тетрадью; названия и порядок уроков 2026–2027 годов ещё требуют сверки с оглавлением именно этого издания.",
      "units": [
        {
          "title": "Module 1. Who’s who? · Кто есть кто?",
          "order": 1,
          "topics": [
            {
              "title": "1a. Члены семьи и внешность (Family members)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "1b. Личная информация и знакомство",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 0,
                "topicIndex": 1
              }
            },
            {
              "title": "1c. Моя страна (My country)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 0,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 2. Here we are! · Вот и мы!",
          "order": 2,
          "topics": [
            {
              "title": "2a. Праздники и особые моменты (Happy times)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "2b. Мой дом и комната (My place)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 1,
                "topicIndex": 1
              }
            },
            {
              "title": "2c. Мой район (My neighbourhood)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 1,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 3. Getting around · Передвижение",
          "order": 3,
          "topics": [
            {
              "title": "3a. Безопасность на дороге (Road safety)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "3b. Транспорт и поездки (On the move)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 2,
                "topicIndex": 1
              }
            },
            {
              "title": "3c. Колёса и транспортные средства (Hot wheels)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 2,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 4. Day after day · День за днём",
          "order": 4,
          "topics": [
            {
              "title": "4a. Распорядок дня (Day in, day out)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "4b. Предложения и планы на день (How about…?)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "4c. Мой любимый день (My favourite day)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 3,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 5. Feasts · Праздники",
          "order": 5,
          "topics": [
            {
              "title": "5a. Время праздников (Festive time)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "5b. Давайте праздновать (Let’s celebrate)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 4,
                "topicIndex": 1
              }
            },
            {
              "title": "5c. Особые дни и традиции (Special days)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 4,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 6. Leisure activities · Досуг",
          "order": 6,
          "topics": [
            {
              "title": "6a. Свободное время и увлечения (Free time)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 5,
                "topicIndex": 0
              }
            },
            {
              "title": "6b. Спорт и игры (Game on!)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 5,
                "topicIndex": 1
              }
            },
            {
              "title": "6c. Любимые занятия (Pastimes)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 5,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 7. Now & then · Тогда и сейчас",
          "order": 7,
          "topics": [
            {
              "title": "7a. В прошлом (In the past)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 6,
                "topicIndex": 0
              }
            },
            {
              "title": "7b. Хэллоуин и прошлые традиции (Halloween spirit)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 6,
                "topicIndex": 1
              }
            },
            {
              "title": "7c. Известные первые достижения (Famous firsts)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 6,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 8. Rules & Regulations · Правила и нормы",
          "order": 8,
          "topics": [
            {
              "title": "8a. Это правило (That’s the rule)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 7,
                "topicIndex": 0
              }
            },
            {
              "title": "8b. Давайте договоримся (Shall we?)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 7,
                "topicIndex": 1
              }
            },
            {
              "title": "8c. Правила и инструкции (Rules & Regulations)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 7,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 9. Food & Refreshments · Еда и напитки",
          "order": 9,
          "topics": [
            {
              "title": "9a. Еда и напитки (Food and drink)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 8,
                "topicIndex": 0
              }
            },
            {
              "title": "9b. В меню (On the menu!)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 8,
                "topicIndex": 1
              }
            },
            {
              "title": "9c. Давайте готовить (Let’s cook!)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 8,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Module 10. Holiday Time · Каникулы",
          "order": 10,
          "topics": [
            {
              "title": "10a. Планы на каникулы (Holiday plans)",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 9,
                "topicIndex": 0
              }
            },
            {
              "title": "10b. Какая погода? (What’s the weather like?)",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 9,
                "topicIndex": 1
              }
            },
            {
              "title": "10c. Выходные и планы (Weekend fun)",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 9,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Дополнительное чтение и культурные материалы Spotlight 6",
          "order": 11,
          "topics": [
            {
              "title": "Culture and identity: family traditions",
              "order": 1,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 0
              }
            },
            {
              "title": "Homes and neighbourhoods around the world",
              "order": 2,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 1
              }
            },
            {
              "title": "Transport and road safety",
              "order": 3,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 2
              }
            },
            {
              "title": "Daily routines and healthy habits",
              "order": 4,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 3
              }
            },
            {
              "title": "Festivals and celebrations",
              "order": 5,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 4
              }
            },
            {
              "title": "Leisure, sports and fair play",
              "order": 6,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 5
              }
            },
            {
              "title": "People and events in the past",
              "order": 7,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 6
              }
            },
            {
              "title": "Rules, instructions and polite requests",
              "order": 8,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 7
              }
            },
            {
              "title": "Food traditions and healthy choices",
              "order": 9,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 8
              }
            },
            {
              "title": "Holiday plans, weather and travel",
              "order": 10,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 9
              }
            },
            {
              "title": "Functional English: phrasal verbs",
              "order": 11,
              "topicRef": {
                "subjectId": "english",
                "unitIndex": 10,
                "topicIndex": 10
              }
            }
          ]
        }
      ]
    },
    {
      "id": "history-russia",
      "title": "История. История России. IX — начало XVI века. 6 класс",
      "authors": "В. Р. Мединский, А. В. Торкунов",
      "source": "https://prosv.ru/product/istoriya-istoriya-rossii-ix-nachalo-xvi-v-6-klass192085701/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Древняя Русь",
          "order": 1,
          "topics": [
            {
              "title": "Восточные славяне и образование Руси",
              "order": 1,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Первые князья и укрепление государства",
              "order": 2,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 0,
                "topicIndex": 1
              }
            },
            {
              "title": "Великое переселение народов и Восточная Европа",
              "order": 3,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 0,
                "topicIndex": 2
              }
            },
            {
              "title": "Олег, Игорь, Ольга и Святослав",
              "order": 4,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 0,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Расцвет и раздробленность",
          "order": 2,
          "topics": [
            {
              "title": "Ярослав Мудрый и культура Руси",
              "order": 1,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Политическая раздробленность Руси",
              "order": 2,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 1,
                "topicIndex": 1
              }
            },
            {
              "title": "Крещение Руси и Владимир Святой",
              "order": 3,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 1,
                "topicIndex": 2
              }
            },
            {
              "title": "Русские земли в период раздробленности",
              "order": 4,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 1,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Монгольское нашествие и борьба за независимость",
          "order": 3,
          "topics": [
            {
              "title": "Монгольское нашествие на Русь",
              "order": 1,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Александр Невский и внешняя угроза",
              "order": 2,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 2,
                "topicIndex": 1
              }
            },
            {
              "title": "Чингисхан и Монгольская империя",
              "order": 3,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 2,
                "topicIndex": 2
              }
            },
            {
              "title": "Золотая Орда и зависимость русских княжеств",
              "order": 4,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 2,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Возвышение Москвы и объединение",
          "order": 4,
          "topics": [
            {
              "title": "Москва и княжеская политика",
              "order": 1,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Куликовская битва и Иван III",
              "order": 2,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Иван Калита и возвышение Москвы",
              "order": 3,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Дмитрий Донской и Куликовская битва",
              "order": 4,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 3,
                "topicIndex": 3
              }
            },
            {
              "title": "Иван III и создание единого государства",
              "order": 5,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 3,
                "topicIndex": 4
              }
            },
            {
              "title": "Культура и повседневная жизнь Руси IX–XV веков",
              "order": 6,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 3,
                "topicIndex": 5
              }
            }
          ]
        },
        {
          "title": "Отдельные параграфы истории Руси",
          "order": 5,
          "topics": [
            {
              "title": "Наследники Ярослава Мудрого",
              "order": 1,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "Русь при Владимире Мономахе",
              "order": 2,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 1
              }
            },
            {
              "title": "Владимиро-Суздальская земля",
              "order": 3,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 2
              }
            },
            {
              "title": "Новгородская земля",
              "order": 4,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 3
              }
            },
            {
              "title": "Галицко-Волынская земля",
              "order": 5,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 4
              }
            },
            {
              "title": "Культура и быт Руси IX — начала XIII века",
              "order": 6,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 5
              }
            },
            {
              "title": "Русь и Великое княжество Литовское",
              "order": 7,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 6
              }
            },
            {
              "title": "Северо-Восточная Русь в конце XIII — начале XIV века",
              "order": 8,
              "topicRef": {
                "subjectId": "history-russia",
                "unitIndex": 4,
                "topicIndex": 7
              }
            }
          ]
        }
      ]
    },
    {
      "id": "world-history",
      "title": "История. Всеобщая история. История Средних веков. 6 класс",
      "authors": "В. Р. Мединский, А. О. Чубарьян",
      "source": "https://prosv.ru/product/istoriya-vseobschaya-istoriya-istoriya-srednih-vekov-6-klass192078001/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Переход к Средневековью",
          "order": 1,
          "topics": [
            {
              "title": "Падение Западной Римской империи",
              "order": 1,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Франки и Карл Великий",
              "order": 2,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 0,
                "topicIndex": 1
              }
            },
            {
              "title": "Европа в IX–XI веках и норманны",
              "order": 3,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 0,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Византия и исламский мир",
          "order": 2,
          "topics": [
            {
              "title": "Византийская империя",
              "order": 1,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Возникновение ислама и Арабский халифат",
              "order": 2,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 1,
                "topicIndex": 1
              }
            },
            {
              "title": "Расцвет и распад Арабского халифата",
              "order": 3,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 1,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Средневековое общество",
          "order": 3,
          "topics": [
            {
              "title": "Феодалы, вассалы и крестьяне",
              "order": 1,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Церковь и средневековая культура",
              "order": 2,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 2,
                "topicIndex": 1
              }
            },
            {
              "title": "Сеньоры, вассалы и феодальная лестница",
              "order": 3,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 2,
                "topicIndex": 2
              }
            },
            {
              "title": "Монастыри, образование и культура Средневековья",
              "order": 4,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 2,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Города и позднее Средневековье",
          "order": 4,
          "topics": [
            {
              "title": "Средневековые города и ремёсла",
              "order": 1,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Крестовые походы и изменения Европы",
              "order": 2,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Города, цехи и торговые союзы",
              "order": 3,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Крестовые походы и их последствия",
              "order": 4,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 3,
                "topicIndex": 3
              }
            },
            {
              "title": "Англия, Франция и Священная Римская империя",
              "order": 5,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 3,
                "topicIndex": 4
              }
            },
            {
              "title": "Страны Азии, Африки и Америки в Средние века",
              "order": 6,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 3,
                "topicIndex": 5
              }
            }
          ]
        },
        {
          "title": "Позднее Средневековье",
          "order": 5,
          "topics": [
            {
              "title": "Чума, Столетняя война и кризис XIV века",
              "order": 1,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "Падение Византии и возвышение Османов",
              "order": 2,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 4,
                "topicIndex": 1
              }
            },
            {
              "title": "Европа на пороге Нового времени",
              "order": 3,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 4,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Цивилизации и культура Средневековья",
          "order": 6,
          "topics": [
            {
              "title": "Япония в Средние века",
              "order": 1,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 5,
                "topicIndex": 0
              }
            },
            {
              "title": "Индия в Средние века",
              "order": 2,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 5,
                "topicIndex": 1
              }
            },
            {
              "title": "Народы и государства Африки",
              "order": 3,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 5,
                "topicIndex": 2
              }
            },
            {
              "title": "Цивилизации доколумбовой Америки",
              "order": 4,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 5,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Позднее Средневековье",
          "order": 7,
          "topics": [
            {
              "title": "Чума, Столетняя война и кризис XIV века",
              "order": 1,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 6,
                "topicIndex": 0
              }
            },
            {
              "title": "Падение Византии и возвышение Османов",
              "order": 2,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 6,
                "topicIndex": 1
              }
            },
            {
              "title": "Европа на пороге Нового времени",
              "order": 3,
              "topicRef": {
                "subjectId": "world-history",
                "unitIndex": 6,
                "topicIndex": 2
              }
            }
          ]
        }
      ]
    },
    {
      "id": "geography",
      "title": "География. 5–6 класс. Полярная звезда",
      "authors": "А. И. Алексеев, В. В. Николина, Е. К. Липкина и др.",
      "source": "https://media.prosv.ru/content/item/16709/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Географическая оболочка и карты",
          "order": 1,
          "topics": [
            {
              "title": "Географическая оболочка Земли",
              "order": 1,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Координаты, масштаб и условные знаки",
              "order": 2,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 0,
                "topicIndex": 1
              }
            },
            {
              "title": "Движения Земли и смена времён года",
              "order": 3,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 0,
                "topicIndex": 2
              }
            }
          ]
        },
        {
          "title": "Литосфера и атмосфера",
          "order": 2,
          "topics": [
            {
              "title": "Рельеф и горные породы",
              "order": 1,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Атмосфера и погода",
              "order": 2,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 1,
                "topicIndex": 1
              }
            },
            {
              "title": "Движения земной коры, землетрясения и вулканизм",
              "order": 3,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 1,
                "topicIndex": 2
              }
            },
            {
              "title": "Атмосферное давление и ветер",
              "order": 4,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 1,
                "topicIndex": 3
              }
            },
            {
              "title": "Влажность воздуха, облака и осадки",
              "order": 5,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 1,
                "topicIndex": 4
              }
            }
          ]
        },
        {
          "title": "Гидросфера",
          "order": 3,
          "topics": [
            {
              "title": "Мировой океан и его части",
              "order": 1,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Волны, течения и приливы",
              "order": 2,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 2,
                "topicIndex": 1
              }
            },
            {
              "title": "Реки и озёра",
              "order": 3,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 2,
                "topicIndex": 2
              }
            },
            {
              "title": "Подземные воды и ледники",
              "order": 4,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 2,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Биосфера и природные комплексы",
          "order": 4,
          "topics": [
            {
              "title": "Биосфера и почва",
              "order": 1,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Природные комплексы и охрана природы",
              "order": 2,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Природные зоны и широтная зональность",
              "order": 3,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Культурные ландшафты и влияние человека",
              "order": 4,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 3,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Подробные параграфы и практикумы по географии",
          "order": 5,
          "topics": [
            {
              "title": "Как люди открывали Землю",
              "order": 1,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "Солнечная система и место Земли",
              "order": 2,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 1
              }
            },
            {
              "title": "Солнечный свет и тепло на Земле",
              "order": 3,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 2
              }
            },
            {
              "title": "Ориентирование на местности",
              "order": 4,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 3
              }
            },
            {
              "title": "План местности и условные знаки",
              "order": 5,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 4
              }
            },
            {
              "title": "Заселение Земли и народы мира",
              "order": 6,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 5
              }
            },
            {
              "title": "Строение литосферы и земная кора",
              "order": 7,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 6
              }
            },
            {
              "title": "Горные породы, минералы и полезные ископаемые",
              "order": 8,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 7
              }
            },
            {
              "title": "Равнины, горы и формы рельефа",
              "order": 9,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 8
              }
            },
            {
              "title": "Состав и строение гидросферы",
              "order": 10,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 9
              }
            },
            {
              "title": "Реки: исток, русло, притоки и устье",
              "order": 11,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 10
              }
            },
            {
              "title": "Речное питание и режим рек",
              "order": 12,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 11
              }
            },
            {
              "title": "Озёра, болота, подземные воды и ледники",
              "order": 13,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 12
              }
            },
            {
              "title": "Гидросфера и человек",
              "order": 14,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 13
              }
            },
            {
              "title": "Состав и строение атмосферы",
              "order": 15,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 14
              }
            },
            {
              "title": "Тепло в атмосфере и температура воздуха",
              "order": 16,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 15
              }
            },
            {
              "title": "Погода, климат и наблюдения",
              "order": 17,
              "topicRef": {
                "subjectId": "geography",
                "unitIndex": 4,
                "topicIndex": 16
              }
            }
          ]
        }
      ]
    },
    {
      "id": "biology",
      "title": "Биология. 6 класс. Базовый уровень",
      "authors": "В. В. Пасечник, С. В. Суматохин, З. Г. Гапонюк и др.; под ред. В. В. Пасечника",
      "source": "https://prosv.ru/product/biologiya-6-klass01/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Растительная клетка и ткани",
          "order": 1,
          "topics": [
            {
              "title": "Ботаника и разнообразие растений",
              "order": 1,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Строение растительной клетки",
              "order": 2,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 0,
                "topicIndex": 1
              }
            },
            {
              "title": "Химический состав клетки и обмен веществ",
              "order": 3,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 0,
                "topicIndex": 2
              }
            },
            {
              "title": "Деление и рост клетки. Растительные ткани",
              "order": 4,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 0,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Органы растения",
          "order": 2,
          "topics": [
            {
              "title": "Корень и корневая система",
              "order": 1,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Побег, стебель и почка",
              "order": 2,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 1,
                "topicIndex": 1
              }
            },
            {
              "title": "Лист и фотосинтез",
              "order": 3,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 1,
                "topicIndex": 2
              }
            },
            {
              "title": "Строение семени и зародыш растения",
              "order": 4,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 1,
                "topicIndex": 3
              }
            },
            {
              "title": "Видоизменения корней и зоны корня",
              "order": 5,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 1,
                "topicIndex": 4
              }
            },
            {
              "title": "Внутреннее строение листа и транспирация",
              "order": 6,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 1,
                "topicIndex": 5
              }
            },
            {
              "title": "Видоизменённые побеги",
              "order": 7,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 1,
                "topicIndex": 6
              }
            }
          ]
        },
        {
          "title": "Жизнедеятельность растения",
          "order": 3,
          "topics": [
            {
              "title": "Дыхание, питание и транспорт веществ",
              "order": 1,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Рост и раздражимость растений",
              "order": 2,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 2,
                "topicIndex": 1
              }
            },
            {
              "title": "Минеральное питание растений и удобрения",
              "order": 3,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 2,
                "topicIndex": 2
              }
            },
            {
              "title": "Фотосинтез, дыхание и выделение",
              "order": 4,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 2,
                "topicIndex": 3
              }
            },
            {
              "title": "Прорастание семян и вегетативное размножение",
              "order": 5,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 2,
                "topicIndex": 4
              }
            }
          ]
        },
        {
          "title": "Размножение и разнообразие",
          "order": 4,
          "topics": [
            {
              "title": "Цветок, опыление и оплодотворение",
              "order": 1,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Семена, плоды и способы распространения",
              "order": 2,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Соцветия и разнообразие цветков",
              "order": 3,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Типы плодов и их распространение",
              "order": 4,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 3,
                "topicIndex": 3
              }
            }
          ]
        },
        {
          "title": "Методы исследования и разнообразие растений",
          "order": 5,
          "topics": [
            {
              "title": "Наблюдение и лабораторные исследования растений",
              "order": 1,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 4,
                "topicIndex": 0
              }
            },
            {
              "title": "Разнообразие водорослей и мхов",
              "order": 2,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 4,
                "topicIndex": 1
              }
            },
            {
              "title": "Папоротники, хвощи и плауны",
              "order": 3,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 4,
                "topicIndex": 2
              }
            },
            {
              "title": "Голосеменные и покрытосеменные растения",
              "order": 4,
              "topicRef": {
                "subjectId": "biology",
                "unitIndex": 4,
                "topicIndex": 3
              }
            }
          ]
        }
      ]
    },
    {
      "id": "art",
      "title": "Изобразительное искусство. 6 класс",
      "authors": "Л. А. Неменская; под редакцией Б. М. Неменского",
      "source": "https://prosv.ru/product/izobrazitel-noe-iskusstvo-6-klass-uchebnik01/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Язык изобразительного искусства",
          "order": 1,
          "topics": [
            {
              "title": "Живопись, графика и цвет",
              "order": 1,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Композиция, ритм и тон",
              "order": 2,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 0,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Жанры и пространство",
          "order": 2,
          "topics": [
            {
              "title": "Натюрморт и перспектива",
              "order": 1,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Портрет и образ человека",
              "order": 2,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 1,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Пейзаж и исторический образ",
          "order": 3,
          "topics": [
            {
              "title": "Пейзаж и образ природы",
              "order": 1,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Историческая картина и культурное наследие",
              "order": 2,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 2,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Подробные уроки по четырём частям изобразительного искусства",
          "order": 4,
          "topics": [
            {
              "title": "Виды пространственных искусств и материалы",
              "order": 1,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Рисунок, линия и ритм линий",
              "order": 2,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Пятно как средство выражения",
              "order": 3,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Основы цветоведения и цветовой круг",
              "order": 4,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 3
              }
            },
            {
              "title": "Цвет и колорит в живописи",
              "order": 5,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 4
              }
            },
            {
              "title": "Объёмные изображения в скульптуре",
              "order": 6,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 5
              }
            },
            {
              "title": "Изображение предметного мира",
              "order": 7,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 6
              }
            },
            {
              "title": "Линейная перспектива и изображение объёма",
              "order": 8,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 7
              }
            },
            {
              "title": "Свет и тень в натюрморте",
              "order": 9,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 8
              }
            },
            {
              "title": "Натюрморт в графике и цвете",
              "order": 10,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 9
              }
            },
            {
              "title": "Конструкция головы и пропорции человека",
              "order": 11,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 10
              }
            },
            {
              "title": "Портрет в скульптуре и сатирические образы",
              "order": 12,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 11
              }
            },
            {
              "title": "Образные возможности освещения в портрете",
              "order": 13,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 12
              }
            },
            {
              "title": "Пейзаж, настроение и городское пространство",
              "order": 14,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 13
              }
            },
            {
              "title": "Виды и жанры искусства XX века",
              "order": 15,
              "topicRef": {
                "subjectId": "art",
                "unitIndex": 3,
                "topicIndex": 14
              }
            }
          ]
        }
      ]
    },
    {
      "id": "music",
      "title": "Музыка. 6 класс",
      "authors": "Г. П. Сергеева, Е. Д. Критская",
      "source": "https://prosv.ru/product/muzika-6-klass-uchebnik01/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Музыкальный образ и язык",
          "order": 1,
          "topics": [
            {
              "title": "Музыкальный образ и средства выразительности",
              "order": 1,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Народная музыка и традиции",
              "order": 2,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 0,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Вокальная и инструментальная музыка",
          "order": 2,
          "topics": [
            {
              "title": "Песня, романс и хор",
              "order": 1,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Музыкальные инструменты и оркестр",
              "order": 2,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 1,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Музыкальный театр и крупные формы",
          "order": 3,
          "topics": [
            {
              "title": "Опера и балет",
              "order": 1,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Симфоническая музыка",
              "order": 2,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 2,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Дополнительные музыкальные жанры и формы",
          "order": 4,
          "topics": [
            {
              "title": "Духовная музыка и хоровые традиции",
              "order": 1,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Романс и камерная вокальная музыка",
              "order": 2,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Авторская песня",
              "order": 3,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Джаз: ритм и импровизация",
              "order": 4,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 3
              }
            },
            {
              "title": "Камерная инструментальная музыка",
              "order": 5,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 4
              }
            },
            {
              "title": "Симфоническая музыка и программная увертюра",
              "order": 6,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 5
              }
            },
            {
              "title": "Музыка в кино и театре",
              "order": 7,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 6
              }
            },
            {
              "title": "Музыкальный проект: анализ произведения",
              "order": 8,
              "topicRef": {
                "subjectId": "music",
                "unitIndex": 3,
                "topicIndex": 7
              }
            }
          ]
        }
      ]
    },
    {
      "id": "technology",
      "title": "Технология. 6 класс",
      "authors": "Е. С. Глозман, О. А. Кожина, Ю. Л. Хотунцев, Е. Н. Кудакова",
      "source": "https://prosv.ru/product/tehnologiya-6-klass-uchebnik01/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Модели и инженерное мышление",
          "order": 1,
          "topics": [
            {
              "title": "Модель и моделирование",
              "order": 1,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Машины и механизмы",
              "order": 2,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 0,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Чертёж и компьютерная графика",
          "order": 2,
          "topics": [
            {
              "title": "Технический рисунок и чертёж",
              "order": 1,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Компьютерная графика и блок-схемы",
              "order": 2,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 1,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Проект и безопасная работа",
          "order": 3,
          "topics": [
            {
              "title": "Материалы и технологические операции",
              "order": 1,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Учебный проект",
              "order": 2,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 2,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Прикладные технологии, материалы и инженерные системы",
          "order": 4,
          "topics": [
            {
              "title": "Свойства материалов и выбор технологии обработки",
              "order": 1,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Ручные инструменты и безопасная обработка древесины",
              "order": 2,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Текстильные материалы и основы швейной технологии",
              "order": 3,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Вязание и текстильные изделия",
              "order": 4,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 3
              }
            },
            {
              "title": "Основы пищевых технологий и гигиена",
              "order": 5,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 4
              }
            },
            {
              "title": "Интерьер, освещение и эргономика",
              "order": 6,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 5
              }
            },
            {
              "title": "Умный дом и автоматизация",
              "order": 7,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 6
              }
            },
            {
              "title": "Электрическая цепь и бытовые приборы",
              "order": 8,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 7
              }
            },
            {
              "title": "Робототехника и исполнительные механизмы",
              "order": 9,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 8
              }
            },
            {
              "title": "Проектирование, испытание и улучшение изделия",
              "order": 10,
              "topicRef": {
                "subjectId": "technology",
                "unitIndex": 3,
                "topicIndex": 9
              }
            }
          ]
        }
      ]
    },
    {
      "id": "pe",
      "title": "Физическая культура. 6–7 классы",
      "authors": "А. П. Матвеев",
      "source": "https://prosv.ru/product/fizicheskaya-kul-tura-6-7-klass-uchebnik101/",
      "status": "course-outline-linked",
      "outlineSource": "Федеральная рабочая программа и структура курса Знариума; постраничная сверка конкретного издания ещё не завершена",
      "units": [
        {
          "title": "Знания о физической культуре",
          "order": 1,
          "topics": [
            {
              "title": "Современное олимпийское движение",
              "order": 1,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 0,
                "topicIndex": 0
              }
            },
            {
              "title": "Физическая подготовка и самоконтроль",
              "order": 2,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 0,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Самостоятельные занятия и безопасность",
          "order": 2,
          "topics": [
            {
              "title": "Разминка и техника безопасности",
              "order": 1,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 1,
                "topicIndex": 0
              }
            },
            {
              "title": "Планирование нагрузки и восстановление",
              "order": 2,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 1,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Двигательные навыки",
          "order": 3,
          "topics": [
            {
              "title": "Гимнастика и координация",
              "order": 1,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 2,
                "topicIndex": 0
              }
            },
            {
              "title": "Лёгкая атлетика и спортивные игры",
              "order": 2,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 2,
                "topicIndex": 1
              }
            }
          ]
        },
        {
          "title": "Виды двигательной деятельности и спортивные игры",
          "order": 4,
          "topics": [
            {
              "title": "Бег, прыжки и метания",
              "order": 1,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 3,
                "topicIndex": 0
              }
            },
            {
              "title": "Баскетбол: передача и ведение мяча",
              "order": 2,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 3,
                "topicIndex": 1
              }
            },
            {
              "title": "Волейбол: подача, приём и командное взаимодействие",
              "order": 3,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 3,
                "topicIndex": 2
              }
            },
            {
              "title": "Футбол: пас, удар и командная тактика",
              "order": 4,
              "topicRef": {
                "subjectId": "pe",
                "unitIndex": 3,
                "topicIndex": 3
              }
            }
          ]
        }
      ]
    },
    {
      "id": "german-primary",
      "title": "Немецкий язык. 6 класс. Учебник. В 2 ч. Часть 1",
      "authors": "И. Л. Бим, Л. В. Садомова, Л. М. Санникова",
      "source": "https://prosv.ru/product/nemetskii-yazik-6-klass-uchebnik-v-2-ch-chast-1-n01/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Повторение и расширение языковой базы",
          "order": 1,
          "topics": [
            {
              "title": "Знакомство и личная информация",
              "order": 1
            },
            {
              "title": "Семья, друзья и отношения",
              "order": 2
            },
            {
              "title": "Школа и учебный день",
              "order": 3
            },
            {
              "title": "Дом и повседневная жизнь",
              "order": 4
            }
          ]
        },
        {
          "title": "Общение в типичных ситуациях",
          "order": 2,
          "topics": [
            {
              "title": "Свободное время и увлечения",
              "order": 1
            },
            {
              "title": "Покупки, еда и услуги",
              "order": 2
            },
            {
              "title": "Город, транспорт и ориентирование",
              "order": 3
            },
            {
              "title": "Погода, времена года и природа",
              "order": 4
            }
          ]
        },
        {
          "title": "Грамматика и речевые умения",
          "order": 3,
          "topics": [
            {
              "title": "Порядок слов в повествовательном и вопросительном предложении",
              "order": 1
            },
            {
              "title": "Настоящее и прошедшее время",
              "order": 2
            },
            {
              "title": "Модальные глаголы и отрицание",
              "order": 3
            },
            {
              "title": "Чтение, аудирование и письменное высказывание",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "french-primary",
      "title": "Французский язык. 6 класс. Учебник",
      "authors": "А. С. Кулигина, А. В. Щепилова",
      "source": "https://prosv.ru/product/frantsuzskii-yazik-6-klass01/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Личность и ближайшее окружение",
          "order": 1,
          "topics": [
            {
              "title": "Представление себя и знакомство",
              "order": 1
            },
            {
              "title": "Семья, друзья и описание человека",
              "order": 2
            },
            {
              "title": "Школа и расписание",
              "order": 3
            },
            {
              "title": "Дом и повседневные занятия",
              "order": 4
            }
          ]
        },
        {
          "title": "Мир вокруг",
          "order": 2,
          "topics": [
            {
              "title": "Досуг и увлечения",
              "order": 1
            },
            {
              "title": "Еда и покупки",
              "order": 2
            },
            {
              "title": "Город и транспорт",
              "order": 3
            },
            {
              "title": "Погода и времена года",
              "order": 4
            }
          ]
        },
        {
          "title": "Языковые средства",
          "order": 3,
          "topics": [
            {
              "title": "Артикли и род существительных",
              "order": 1
            },
            {
              "title": "Прилагательные и согласование",
              "order": 2
            },
            {
              "title": "Настоящее время распространённых глаголов",
              "order": 3
            },
            {
              "title": "Вопросительные и отрицательные конструкции",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "german-second",
      "title": "Немецкий язык. Второй иностранный язык. 6 класс. Учебник",
      "authors": "М. М. Аверин, Ф. Джин, Л. Рорман и др.",
      "source": "https://prosv.ru/product/nemetskii-yazik-6-klass01/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Первые ситуации общения",
          "order": 1,
          "topics": [
            {
              "title": "Приветствие, знакомство и личные сведения",
              "order": 1
            },
            {
              "title": "Семья и друзья",
              "order": 2
            },
            {
              "title": "Школа и расписание",
              "order": 3
            },
            {
              "title": "Дом и комната",
              "order": 4
            }
          ]
        },
        {
          "title": "Повседневная жизнь",
          "order": 2,
          "topics": [
            {
              "title": "Свободное время",
              "order": 1
            },
            {
              "title": "Еда и покупки",
              "order": 2
            },
            {
              "title": "Город и транспорт",
              "order": 3
            },
            {
              "title": "Погода и календарь",
              "order": 4
            }
          ]
        },
        {
          "title": "Основы языка",
          "order": 3,
          "topics": [
            {
              "title": "Алфавит, произношение и чтение",
              "order": 1
            },
            {
              "title": "Артикли и род существительных",
              "order": 2
            },
            {
              "title": "Личные местоимения и глагол sein/haben",
              "order": 3
            },
            {
              "title": "Простое предложение и вопросы",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "french-second",
      "title": "Французский язык. Второй иностранный язык. 6 класс. В 2 ч. Часть 1",
      "authors": "Н. А. Селиванова, А. Ю. Шашурина",
      "source": "https://prosv.ru/product/frantsuzskii-yazik-vtoroi-inostrannii-yazik-6-klass-v-2-h-ch-ch-101/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Первые ситуации общения",
          "order": 1,
          "topics": [
            {
              "title": "Приветствие и знакомство",
              "order": 1
            },
            {
              "title": "Семья и друзья",
              "order": 2
            },
            {
              "title": "Школа и учебные принадлежности",
              "order": 3
            },
            {
              "title": "Дом и повседневные занятия",
              "order": 4
            }
          ]
        },
        {
          "title": "Повседневные темы",
          "order": 2,
          "topics": [
            {
              "title": "Еда и покупки",
              "order": 1
            },
            {
              "title": "Досуг и увлечения",
              "order": 2
            },
            {
              "title": "Город и транспорт",
              "order": 3
            },
            {
              "title": "Погода и времена года",
              "order": 4
            }
          ]
        },
        {
          "title": "Основы французского языка",
          "order": 3,
          "topics": [
            {
              "title": "Звуки, буквы и правила чтения",
              "order": 1
            },
            {
              "title": "Артикли и род существительных",
              "order": 2
            },
            {
              "title": "Личные местоимения и être/avoir",
              "order": 3
            },
            {
              "title": "Простые вопросы и отрицание",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "english-second",
      "title": "Английский язык. Второй иностранный язык. 6 класс",
      "authors": "Е. Г. Маневич, А. А. Полякова, Д. Дули, В. Эванс и др.",
      "source": "https://prosv.ru/product/angliiskii-yazik-vtoroi-inostrannii-yazik-6-klass-elektronnaya-forma-uchebnika02/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Everyday communication",
          "order": 1,
          "topics": [
            {
              "title": "Personal information and family",
              "order": 1
            },
            {
              "title": "School life and daily routine",
              "order": 2
            },
            {
              "title": "Home and neighbourhood",
              "order": 3
            },
            {
              "title": "Free time and hobbies",
              "order": 4
            }
          ]
        },
        {
          "title": "The world around us",
          "order": 2,
          "topics": [
            {
              "title": "Food, shopping and services",
              "order": 1
            },
            {
              "title": "Town, transport and directions",
              "order": 2
            },
            {
              "title": "Weather, seasons and nature",
              "order": 3
            },
            {
              "title": "Travel and holidays",
              "order": 4
            }
          ]
        },
        {
          "title": "Language toolkit",
          "order": 3,
          "topics": [
            {
              "title": "Present and past forms",
              "order": 1
            },
            {
              "title": "Questions and negatives",
              "order": 2
            },
            {
              "title": "Countable and uncountable nouns",
              "order": 3
            },
            {
              "title": "Comparisons and future intentions",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "chinese-second",
      "title": "Китайский язык. Второй иностранный язык. 6 класс",
      "authors": "М. Б. Рукодельникова, О. А. Салазанова, Ли Тао",
      "source": "https://prosv.ru/product/kitaiskii-yazik-vtoroi-inostrannii-yazik-6-klass-elektronnaya-forma-uchebnika102/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Звуковая и письменная система",
          "order": 1,
          "topics": [
            {
              "title": "Пининь и четыре тона",
              "order": 1
            },
            {
              "title": "Иероглиф: ключи и черты",
              "order": 2
            },
            {
              "title": "Порядок черт и базовые принципы письма",
              "order": 3
            },
            {
              "title": "Числа, даты и время",
              "order": 4
            }
          ]
        },
        {
          "title": "Общение",
          "order": 2,
          "topics": [
            {
              "title": "Приветствие и знакомство",
              "order": 1
            },
            {
              "title": "Семья и друзья",
              "order": 2
            },
            {
              "title": "Школа и класс",
              "order": 3
            },
            {
              "title": "Еда, покупки и повседневные ситуации",
              "order": 4
            }
          ]
        },
        {
          "title": "Грамматика и речь",
          "order": 3,
          "topics": [
            {
              "title": "Порядок слов в простом предложении",
              "order": 1
            },
            {
              "title": "Вопросительные частицы и вопросительные слова",
              "order": 2
            },
            {
              "title": "Местоимения и счётные слова",
              "order": 3
            },
            {
              "title": "Отрицание и базовые конструкции",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "russian-native",
      "title": "Русский родной язык. 6 класс. Учебник",
      "authors": "О. М. Александрова, О. В. Загоровская, С. И. Богданов и др.",
      "source": "https://prosv.ru/product/russkii-rodnoi-yazik-6-klass-uchebnik01/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Русский язык как часть культуры",
          "order": 1,
          "topics": [
            {
              "title": "Русский язык в жизни общества и культуры",
              "order": 1
            },
            {
              "title": "Язык и история народа",
              "order": 2
            },
            {
              "title": "Литературный язык и языковое разнообразие",
              "order": 3
            }
          ]
        },
        {
          "title": "Речь и общение",
          "order": 2,
          "topics": [
            {
              "title": "Речевой этикет и нормы общения",
              "order": 1
            },
            {
              "title": "Текст, тема и основная мысль",
              "order": 2
            },
            {
              "title": "Выразительность и точность речи",
              "order": 3
            }
          ]
        },
        {
          "title": "Лексика и грамматика в речи",
          "order": 3,
          "topics": [
            {
              "title": "Заимствованные слова и неологизмы",
              "order": 1
            },
            {
              "title": "Фразеологизмы и пословицы",
              "order": 2
            },
            {
              "title": "Словообразование и выразительные возможности языка",
              "order": 3
            }
          ]
        }
      ]
    },
    {
      "id": "native-literature",
      "title": "Родная русская литература. 6 класс. Учебник",
      "authors": "О. М. Александрова, М. А. Аристова, Н. В. Беляева и др.",
      "source": "https://prosv.ru/product/rodnaya-russkaya-literatura-6-klass-uchebnik01/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Авторская предварительная структура для начала переноса; это не оглавление конкретного издания и требует сверки по официальному содержанию.",
      "units": [
        {
          "title": "Фольклор и литературная традиция",
          "order": 1,
          "topics": [
            {
              "title": "Малые жанры фольклора",
              "order": 1
            },
            {
              "title": "Предания, легенды и историческая память",
              "order": 2
            },
            {
              "title": "Народные песни и обрядовая поэзия",
              "order": 3
            }
          ]
        },
        {
          "title": "Русская литература и нравственные вопросы",
          "order": 2,
          "topics": [
            {
              "title": "Художественный образ и характер героя",
              "order": 1
            },
            {
              "title": "Тема семьи и взросления",
              "order": 2
            },
            {
              "title": "Дружба, честь и нравственный выбор",
              "order": 3
            }
          ]
        },
        {
          "title": "Чтение и анализ",
          "order": 3,
          "topics": [
            {
              "title": "Сюжет и композиция произведения",
              "order": 1
            },
            {
              "title": "Язык автора и художественные детали",
              "order": 2
            },
            {
              "title": "Сопоставление произведений и читательский отзыв",
              "order": 3
            }
          ]
        }
      ]
    },
    {
      "id": "dnkr-2027",
      "title": "Духовно-нравственная культура России. 6 класс. Учебник",
      "authors": "А. В. Лубков, А. С. Кульберг, А. В. Клименко и др.",
      "source": "https://academia-moscow.ru/dnkr/",
      "status": "future-course-awaiting-approved-program",
      "outlineSource": "Учебный курс заявлен в каталоге на 2027/28 год. До утверждения рабочей программы и появления подтверждённого оглавления темы не выдумываются.",
      "units": [
        {
          "title": "Содержание будет добавлено после утверждения программы",
          "order": 1,
          "topics": [
            {
              "title": "Ожидание официальной рабочей программы и оглавления учебника",
              "order": 1
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-1",
      "title": "История нашего края. Краснодарский край. 6 класс",
      "authors": "О. В. Матвеев",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-2",
      "title": "История нашего края. Республика Марий Эл. 6 класс",
      "authors": "С. В. Свечников",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-3",
      "title": "История нашего края. Республика Бурятия. 6 класс",
      "authors": "Н. В. Номогоева, М. В. Убеева, Ц. Ц. Цыренова и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-4",
      "title": "История нашего края. Калининградская область. 6 класс",
      "authors": "А. П. Кретинин, А. Ю. Петрунин, А. А. Филёв",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-5",
      "title": "История нашего края. Республика Адыгея. 6 класс",
      "authors": "Р. Х. Почешхов, А. В. Булгаков, А. А. Ачмиз и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-6",
      "title": "История нашего края. Республика Башкортостан. 6–7 классы",
      "authors": "А. З. Азнабаев, Ф. А. Рахимов, Р. Р. Мухаметова и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-7",
      "title": "История нашего края. Республика Дагестан. 6 класс",
      "authors": "М. М. Муртазаев, М. Г. Омаров",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-8",
      "title": "История нашего края. Республика Ингушетия. 6 класс",
      "authors": "З. А. Акиева, Л. М. Долгиева, М. М. Дзуматова и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-9",
      "title": "История нашего края. Кабардино-Балкарская Республика. 6 класс",
      "authors": "З. Х. Журтова, А. Х. Кажаров, Х. М. Мамсиров и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-10",
      "title": "История нашего края. Карачаево-Черкесская Республика. 6 класс",
      "authors": "А. У. Батчаев, Е. В. Бирюкова, З. М. Джемакулова и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-11",
      "title": "История нашего края. Республика Мордовия. 6 класс",
      "authors": "В. А. Арсентьев, А. М. Арсентьев, А. Г. Богатырёв и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-12",
      "title": "История нашего края. Ростовская область. 6 класс",
      "authors": "В. Н. Осадченко, Ю. Г. Галий",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-13",
      "title": "История нашего края. Сахалинская область. 6 класс",
      "authors": "А. В. Грищенко, Д. Дин, А. В. Щеглов",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-14",
      "title": "История нашего края. Республика Алтай. 6 класс",
      "authors": "А. В. Иркитова, М. В. Тадышева, О. М. Ивлева и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-15",
      "title": "История нашего края. Республика Татарстан. 6 класс",
      "authors": "А. А. Фахрутдинова, Э. Н. Гибадуллина",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-16",
      "title": "История нашего края. Тува. XVI век — 1921 год. 6 класс",
      "authors": "Л. Д. Донгак, В. О. Даржаа, Н. М. Моллеров",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-17",
      "title": "История нашего края. Удмуртская Республика. 6 класс",
      "authors": "А. М. Касимов, Н. В. Култашева, А. Г. Пислегин и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-18",
      "title": "История нашего края. Чувашская Республика. 6 класс",
      "authors": "Ю. В. Гусаров, Д. В. Басманцев, Д. В. Егоров и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-19",
      "title": "История нашего края. Республика Калмыкия. 6 класс",
      "authors": "Авторский коллектив — см. федеральный перечень",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-20",
      "title": "История нашего края. Воронежская область. 6 класс",
      "authors": "С. В. Кретинин, Г. Н. Мокшин, Н. А. Комолов и др.",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-21",
      "title": "История нашего края. Ставропольский край. 6 класс",
      "authors": "См. официальный перечень",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-22",
      "title": "История нашего края. Республика Коми. 6 класс",
      "authors": "Е. А. Русеева",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "regional-history-23",
      "title": "История нашего края. Донбасс и Новороссия. 6–7 классы",
      "authors": "Коллектив авторов, указанный в федеральном перечне",
      "source": "https://base.garant.ru/414635956/b89690251be5277812a78962f6302560/",
      "status": "framework-only-needs-regional-toc",
      "outlineSource": "Федеральное письмо Минпросвещения от 12.03.2025 № ОК-747/03 задаёт рамку 6 класса: история субъекта в Средние века и Новое время до начала XX века; конкретные главы регионального учебника не подтверждены.",
      "units": [
        {
          "title": "История края в Средние века",
          "order": 1,
          "topics": [
            {
              "title": "Территория края и население в Средние века",
              "order": 1
            },
            {
              "title": "Политические образования и местная власть",
              "order": 2
            },
            {
              "title": "Хозяйство, торговля и повседневная жизнь",
              "order": 3
            },
            {
              "title": "Культура, религия и исторические памятники",
              "order": 4
            }
          ]
        },
        {
          "title": "Край в составе Российского государства",
          "order": 2,
          "topics": [
            {
              "title": "Вхождение территории в состав России и его предпосылки",
              "order": 1
            },
            {
              "title": "Административные изменения и управление",
              "order": 2
            },
            {
              "title": "Население, хозяйство и общество в Новое время",
              "order": 3
            },
            {
              "title": "Край на рубеже XIX–XX веков",
              "order": 4
            }
          ]
        }
      ]
    },
    {
      "id": "english-advanced",
      "title": "Английский язык. 6 класс. Углублённый уровень",
      "authors": "К. М. Баранова, Д. Дули, В. В. Копылова и др.",
      "source": "https://prosv.ru/product/angliiskii-yazik-6-klass-uglublyonnii-uroven-elektronnaya-forma-uchebnika-n02/",
      "status": "draft-outline-needs-book-toc",
      "outlineSource": "Предварительная структура для углублённого уровня; требуется сверка с содержанием Starlight конкретного издания.",
      "units": [
        {
          "title": "Personal identity and relationships",
          "order": 1,
          "topics": [
            {
              "title": "Personal information and character",
              "order": 1
            },
            {
              "title": "Family, friends and relationships",
              "order": 2
            },
            {
              "title": "Feelings and personal experiences",
              "order": 3
            }
          ]
        },
        {
          "title": "School, home and everyday life",
          "order": 2,
          "topics": [
            {
              "title": "School subjects and school life",
              "order": 1
            },
            {
              "title": "Home, household and neighbourhood",
              "order": 2
            },
            {
              "title": "Daily routines and healthy habits",
              "order": 3
            }
          ]
        },
        {
          "title": "The wider world",
          "order": 3,
          "topics": [
            {
              "title": "Travel, transport and tourism",
              "order": 1
            },
            {
              "title": "Nature, weather and environmental issues",
              "order": 2
            },
            {
              "title": "Food, shopping and consumer choices",
              "order": 3
            }
          ]
        },
        {
          "title": "Advanced language practice",
          "order": 4,
          "topics": [
            {
              "title": "Present, past and future forms",
              "order": 1
            },
            {
              "title": "Perfect and continuous aspects",
              "order": 2
            },
            {
              "title": "Modal verbs and complex sentence patterns",
              "order": 3
            },
            {
              "title": "Reading, listening, writing and speaking strategies",
              "order": 4
            }
          ]
        }
      ]
    }
  ],
  "counts": {
    "mainBooks": 12,
    "additionalBooks": 33,
    "total": 45,
    "verifiedExactContents": 0
  }
};
})();
