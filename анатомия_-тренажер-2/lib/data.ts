import { Question } from "./types";

export const questions: Question[] = [
  {
    id: 1,
    section: "Занятие 1",
    text: "Верхней границей спинного мозга (medulla spinalis) является:",
    options: [
      { id: 1, text: "нижний край большого затылочного отверстия (foramen magnum)", isCorrect: true },
      { id: 2, text: "граница между первым и вторым шейными позвонками", isCorrect: false },
      { id: 3, text: "межпозвоночный диск между вторым и третьим шейными позвонками", isCorrect: false },
      { id: 4, text: "перекрест пирамид (decussatio pyramidum)", isCorrect: true },
      { id: 5, text: "место выхода первой пары спинномозговых корешков (radix spinalis)", isCorrect: true }
    ]
  },
  {
    id: 2,
    section: "Занятие 1",
    text: "Нижняя граница спинного мозга (medulla spinalis) находится на уровне:",
    options: [
      { id: 6, text: "межпозвоночного диска между первым и вторым поясничными позвонками", isCorrect: true },
      { id: 7, text: "мыса крестца (promontorium)", isCorrect: false },
      { id: 8, text: "первого копчикового позвонка (vertebra coccigygea)", isCorrect: false },
      { id: 9, text: "последнего копчикового позвонка (vertebra coccigygea)", isCorrect: false },
      { id: 10, text: "крестцовой расщелины (hiatus sacralis)", isCorrect: false }
    ]
  },
  {
    id: 3,
    section: "Занятие 1",
    text: "Шейное утолщение (intumescentia cervicalis) спинного мозга (medulla spinalis) находится на уровне:",
    options: [
      { id: 11, text: "от 1 до 3 шейного сегмента", isCorrect: false },
      { id: 12, text: "от 3 до 4 шейного сегмента", isCorrect: false },
      { id: 13, text: "от 5 до 8 шейного сегмента", isCorrect: true },
      { id: 14, text: "от 7 до 8 шейного сегмента", isCorrect: false },
      { id: 15, text: "от 1 до 8 шейного сегмента", isCorrect: false }
    ]
  },
  {
    id: 4,
    section: "Занятие 1",
    text: "Пояснично-крестцовое утолщение (intumescentia lumbosacralis) спинного мозга (medulla spinalis) находится на уровне:",
    options: [
      { id: 16, text: "всех поясничных и крестцовых сегментов", isCorrect: false },
      { id: 17, text: "5-го поясничного и 1-го крестцового сегментов", isCorrect: false },
      { id: 18, text: "1-5 поясничных и 1-4 крестцовых сегментов", isCorrect: true },
      { id: 19, text: "5-го поясничного и 1-5-го крестцовых сегментов", isCorrect: false },
      { id: 20, text: "только 1-5-го поясничных сегментов", isCorrect: false }
    ]
  },
  {
    id: 5,
    section: "Занятие 1",
    text: "Терминальная нить (filum terminale (spinale)):",
    options: [
      { id: 21, text: "заканчивается на уровне 2-го копчикового позвонка", isCorrect: true },
      { id: 22, text: "заканчивается на уровне 2-го крестцового позвонка", isCorrect: false },
      { id: 23, text: "заканчивается на уровне 1-2-го поясничного позвонка", isCorrect: false },
      { id: 24, text: "имеет 2 части", isCorrect: true },
      { id: 25, text: "является рудиментом каудального конца спинного мозга (medulla spinalis)", isCorrect: true }
    ]
  },
  {
    id: 6,
    section: "Занятие 1",
    text: "На уровне первого поясничного позвонка находятся:",
    options: [
      { id: 26, text: "копчиковые сегменты спинного мозга (medulla spinalis)", isCorrect: true },
      { id: 27, text: "1-й поясничный сегмент спинного мозга (medulla spinalis)", isCorrect: false },
      { id: 28, text: "4-5-й поясничные сегменты спинного мозга (medulla spinalis)", isCorrect: false },
      { id: 29, text: "грудные сегменты спинного мозга (medulla spinalis)", isCorrect: false },
      { id: 30, text: "мозговой конус (conus medullaris)", isCorrect: true }
    ]
  },
  {
    id: 7,
    section: "Занятие 1",
    text: "Поясничные сегменты спинного мозга (medulla spinalis) находятся на уровне:",
    options: [
      { id: 31, text: "7-9 грудных позвонков", isCorrect: false },
      { id: 32, text: "10-11 грудных позвонков", isCorrect: true },
      { id: 33, text: "1-2 поясничных позвонков", isCorrect: false },
      { id: 34, text: "1-5 поясничных позвонков", isCorrect: false },
      { id: 35, text: "крестцовых позвонков", isCorrect: false }
    ]
  },
  {
    id: 8,
    section: "Занятие 1",
    text: "Какие борозды и щели имеет спинной мозг(medulla spinalis)?",
    options: [
      { id: 36, text: "задняя срединная борозда (sulcus medianus posterior)", isCorrect: true },
      { id: 37, text: "передняя срединная щель (fissura mediana anterior)", isCorrect: true },
      { id: 38, text: "задняя промежуточная борозда (sulcus intermedius posterior)", isCorrect: true },
      { id: 39, text: "заднелатеральная борозда (sulcus posterolateralis)", isCorrect: true },
      { id: 40, text: "переднелатеральная борозда (sulcus anterolateralis)", isCorrect: true }
    ]
  },
  {
    id: 9,
    section: "Занятие 1",
    text: "В каких отделах спинного мозга (medulla spinalis) находятся утолщения?",
    options: [
      { id: 41, text: "в шейном", isCorrect: true },
      { id: 42, text: "в грудном", isCorrect: false },
      { id: 43, text: "в копчиковом", isCorrect: false },
      { id: 44, text: "в каудальном", isCorrect: false },
      { id: 45, text: "в пояснично-крестцовом", isCorrect: true }
    ]
  },
  {
    id: 10,
    section: "Занятие 1",
    text: "Спинной мозг (medulla spinalis) заканчивается:",
    options: [
      { id: 46, text: "пояснично-крестцовым утолщением (intumescentia lumbosacralis)", isCorrect: false },
      { id: 47, text: "крестцовыми сегментами (segmentum sacralis)", isCorrect: false },
      { id: 48, text: "мозговым конусом (conus medullaris)", isCorrect: true },
      { id: 49, text: "конским хвостом (cauda equina)", isCorrect: false },
      { id: 50, text: "передним корешком (radix anterior)", isCorrect: false }
    ]
  },
  {
    id: 11,
    section: "Занятие 1",
    text: "Передние корешки (radix anterior) спинного мозга (medulla spinalis) выходят из:",
    options: [
      { id: 51, text: "передней срединной щели (fissura mediana anterior)", isCorrect: false },
      { id: 52, text: "переднелатеральной борозды (sulcus anterolateralis)", isCorrect: true },
      { id: 53, text: "мозгового конуса (conus medullaris)", isCorrect: false },
      { id: 54, text: "заднелатеральной борозды (sulcus posterolateralis)", isCorrect: false },
      { id: 55, text: "терминальной нити (filum terminale)", isCorrect: false }
    ]
  },
  {
    id: 12,
    section: "Занятие 1",
    text: "Терминальная нить (filum terminale):",
    options: [
      { id: 56, text: "начинается от мозгового конуса (conus medullaris)", isCorrect: true },
      { id: 57, text: "имеет внутреннюю и наружную части", isCorrect: true },
      { id: 58, text: "окружена корешками поясничных спинномозговых нервов", isCorrect: true },
      { id: 59, text: "является продолжением оболочек спинного мозга", isCorrect: true },
      { id: 60, text: "в верхних отделах содержит нервную ткань", isCorrect: true }
    ]
  },
  {
    id: 13,
    section: "Занятие 1",
    text: "Передние канатики (funiculus anterior) спинного мозга (medulla spinalis):",
    options: [
      { id: 61, text: "являются местом выхода передних корешков (radix anterior)", isCorrect: false },
      { id: 62, text: "являются местом выхода терминальной нити (filum terminale)", isCorrect: false },
      { id: 63, text: "имеются только в шейных сегментах (segmentum cervicalis)", isCorrect: false },
      { id: 64, text: "ограничены передней срединной щелью (fissura mediana anterior)", isCorrect: true },
      { id: 65, text: "ограничены переднелатеральной бороздой (sulcus anterolateralis)", isCorrect: true }
    ]
  },
  {
    id: 14,
    section: "Занятие 1",
    text: "Задние корешки (radix posterior) спинного мозга (medulla spinalis) выходят из:",
    options: [
      { id: 66, text: "задней срединной борозды (sulcus medianus posterior)", isCorrect: false },
      { id: 67, text: "переднелатеральной борозды (sulcus anterolateralis)", isCorrect: false },
      { id: 68, text: "мозгового конуса (conus medullaris)", isCorrect: false },
      { id: 69, text: "заднелатеральной борозды (sulcus posterolateralis)", isCorrect: true },
      { id: 70, text: "заднего канатика (funiculus posterior)", isCorrect: false }
    ]
  },
  {
    id: 15,
    section: "Занятие 1",
    text: "Спинной мозг (medulla spinalis) делится на сегменты:",
    options: [
      { id: 71, text: "межпозвоночными дисками", isCorrect: false },
      { id: 72, text: "местами выхода передних корешков", isCorrect: false },
      { id: 73, text: "местами выхода задних корешков", isCorrect: false },
      { id: 74, text: "поперечными линиями", isCorrect: false },
      { id: 75, text: "иным способом", isCorrect: true }
    ]
  },
  {
    id: 16,
    section: "Занятие 1",
    text: "Границей между сегментами на спинном мозге (medulla spinalis) является:",
    options: [
      { id: 76, text: "пограничная линия (linea terminalis)", isCorrect: false },
      { id: 77, text: "конечная нить (filum terminale (spinale))", isCorrect: false },
      { id: 78, text: "место выхода передних корешков", isCorrect: false },
      { id: 79, text: "место выхода задних корешков", isCorrect: false },
      { id: 80, text: "граница между сегментами на спинном мозге не видна", isCorrect: true }
    ]
  },
  {
    id: 17,
    section: "Занятие 1",
    text: "Количество сегментов в спинном мозге (medulla spinalis) равно:",
    options: [
      { id: 81, text: "количеству позвонков в позвоночном столбе", isCorrect: false },
      { id: 82, text: "количеству туловищных сомитов", isCorrect: false },
      { id: 83, text: "количеству пар спинномозговых нервов", isCorrect: true },
      { id: 84, text: "количеству передних корешков", isCorrect: false },
      { id: 85, text: "количеству задних корешков", isCorrect: false }
    ]
  },
  {
    id: 18,
    section: "Занятие 1",
    text: "В спинном мозге (medulla spinalis) выделяют следующие группы сегментов:",
    options: [
      { id: 86, text: "грудные", isCorrect: true },
      { id: 87, text: "брюшные", isCorrect: false },
      { id: 88, text: "поясничные", isCorrect: true },
      { id: 89, text: "тазовые", isCorrect: false },
      { id: 90, text: "крестцовые", isCorrect: true }
    ]
  },
  {
    id: 19,
    section: "Занятие 1",
    text: "Выберите все правильные утверждения:",
    options: [
      { id: 91, text: "каждый сегмент спинного мозга лежит выше позвонка того же номера", isCorrect: false },
      { id: 92, text: "сегментов спинного мозга столько, сколько позвонков в позвоночном столбе", isCorrect: false },
      { id: 93, text: "сегментов спинного мозга столько, сколько пар спинномозговых нервов", isCorrect: true },
      { id: 94, text: "шейных сегментов спинного мозга семь", isCorrect: false },
      { id: 95, text: "крестцовых сегментов спинного мозга пять", isCorrect: true }
    ]
  },
  {
    id: 20,
    section: "Занятие 1",
    text: "Выберите все правильные утверждения:",
    options: [
      { id: 96, text: "шейных сегментов спинного мозга семь", isCorrect: false },
      { id: 97, text: "грудных сегментов спинного мозга двенадцать", isCorrect: true },
      { id: 98, text: "поясничных сегментов спинного мозга пять", isCorrect: true },
      { id: 99, text: "крестцовых сегментов спинного мозга три-пять", isCorrect: false },
      { id: 100, text: "копчиковых сегментов спинного мозга три-пять", isCorrect: false }
    ]
  },
  {
    id: 21,
    section: "Занятие 1",
    text: "Спинной мозг (medulla spinalis) делится на сегменты:",
    options: [
      { id: 101, text: "согласно строению серого вещества спинного мозга", isCorrect: false },
      { id: 102, text: "согласно строению белого вещества спинного мозга", isCorrect: false },
      { id: 103, text: "согласно внешнему строению", isCorrect: false },
      { id: 104, text: "согласно образованию пары спинномозговых нервов", isCorrect: true },
      { id: 105, text: "согласно позвонкам в позвоночном столбе", isCorrect: false }
    ]
  },
  {
    id: 22,
    section: "Занятие 1",
    text: "Функциональные типы нейронов, встречающиеся в человеческом организме:",
    options: [
      { id: 106, text: "чувствительный", isCorrect: true },
      { id: 107, text: "вставочный", isCorrect: true },
      { id: 108, text: "двигательный", isCorrect: true },
      { id: 109, text: "нейросекреторный", isCorrect: true },
      { id: 110, text: "рецепторный", isCorrect: true }
    ]
  },
  {
    id: 23,
    section: "Занятие 1",
    text: "Морфологические типы нейронов, встречающихся в человеческом организме:",
    options: [
      { id: 111, text: "униполярный", isCorrect: false },
      { id: 112, text: "псевдоуниполярный", isCorrect: true },
      { id: 113, text: "биполярный", isCorrect: true },
      { id: 114, text: "мультиполярный", isCorrect: true }
    ]
  },
  {
    id: 24,
    section: "Занятие 1",
    text: "Положение тела чувствительного нейрона, характерное для образований спинного мозга (medulla spinalis):",
    options: [
      { id: 115, text: "задние рога (cornu posterius) спинного мозга", isCorrect: false },
      { id: 116, text: "боковые рога (cornu laterale) спинного мозга", isCorrect: false },
      { id: 117, text: "спинномозговой ганглий (ganglion spinale)", isCorrect: true },
      { id: 118, text: "передние канатики (funiculus anterior)", isCorrect: false },
      { id: 119, text: "задние канатики (funiculus posterior)", isCorrect: false }
    ]
  },
  {
    id: 25,
    section: "Занятие 1",
    text: "Положение тела вставочного нейрона соматической рефлекторной дуги в сером веществе спинного мозга (medulla spinalis):",
    options: [
      { id: 120, text: "передние рога (cornu anterius) спинного мозга", isCorrect: false },
      { id: 121, text: "боковые рога (cornu laterale) спинного мозга", isCorrect: false },
      { id: 122, text: "задние рога (cornu posterius) спинного мозга", isCorrect: true },
      { id: 123, text: "задние канатики (funiculus posterior)", isCorrect: false },
      { id: 124, text: "спинномозговой ганглий (ganglion spinale)", isCorrect: false }
    ]
  },
  {
    id: 26,
    section: "Занятие 1",
    text: "Ядром чувствительной порции спинномозгового нерва являются:",
    options: [
      { id: 125, text: "тела мультиполярных нейронов", isCorrect: false },
      { id: 126, text: "тела секреторных нейронов", isCorrect: false },
      { id: 127, text: "тела вставочных нейронов", isCorrect: false },
      { id: 128, text: "тела мотонейронов", isCorrect: false },
      { id: 129, text: "тела чувствительных нейронов", isCorrect: true }
    ]
  },
  {
    id: 27,
    section: "Занятие 1",
    text: "Ядром двигательной порции спинномозгового нерва являются:",
    options: [
      { id: 130, text: "тела вставочных нейронов", isCorrect: false },
      { id: 131, text: "тела двигательных нейронов", isCorrect: true },
      { id: 132, text: "тела ассоциативных нейронов", isCorrect: false },
      { id: 133, text: "тела чувствительных нейронов", isCorrect: false },
      { id: 134, text: "тела секреторных нейронов", isCorrect: false }
    ]
  },
  {
    id: 28,
    section: "Занятие 1",
    text: "Чувствительный нейрон по строению является:",
    options: [
      { id: 135, text: "биполярной клеткой", isCorrect: false },
      { id: 136, text: "мультиполярной клеткой", isCorrect: false },
      { id: 137, text: "псевдоуниполярной клеткой", isCorrect: true },
      { id: 138, text: "униполярной клеткой", isCorrect: false },
      { id: 139, text: "равноотростчатой клеткой", isCorrect: false }
    ]
  },
  {
    id: 29,
    section: "Занятие 1",
    text: "Началом соматических рефлекторных дуг являются рецепторы, расположенные:",
    options: [
      { id: 140, text: "в коже", isCorrect: true },
      { id: 141, text: "в стенке внутренних органов", isCorrect: false },
      { id: 142, text: "в стенке сосудов", isCorrect: false },
      { id: 143, text: "в сухожилиях мышц", isCorrect: true },
      { id: 144, text: "в связках", isCorrect: true }
    ]
  },
  {
    id: 30,
    section: "Занятие 1",
    text: "Первым звеном рефлекторной дуги является:",
    options: [
      { id: 145, text: "эфферентный нейрон", isCorrect: false },
      { id: 146, text: "афферентный нейрон", isCorrect: true },
      { id: 147, text: "ассоциативный нейрон", isCorrect: false },
      { id: 148, text: "чувствительный нейрон", isCorrect: true },
      { id: 149, text: "двигательный нейрон", isCorrect: false }
    ]
  },
  {
    id: 31,
    section: "Занятие 1",
    text: "Последним звеном рефлекторной дуги является:",
    options: [
      { id: 150, text: "эфферентный нейрон", isCorrect: true },
      { id: 151, text: "афферентный нейрон", isCorrect: false },
      { id: 152, text: "ассоциативный нейрон", isCorrect: false },
      { id: 153, text: "двигательный нейрон", isCorrect: true },
      { id: 154, text: "чувствительный нейрон", isCorrect: false }
    ]
  },
  {
    id: 32,
    section: "Занятие 1",
    text: "Рефлекторная дуга:",
    options: [
      { id: 155, text: "состоит только из трех нейронов", isCorrect: false },
      { id: 156, text: "может быть образована одним нейроном", isCorrect: false },
      { id: 157, text: "может быть образована двумя нейронами", isCorrect: true },
      { id: 158, text: "может быть образована тремя нейронами", isCorrect: true },
      { id: 159, text: "может быть образована более чем тремя нейронами", isCorrect: true }
    ]
  },
  {
    id: 33,
    section: "Занятие 1",
    text: "Соматические рефлекторные дуги:",
    options: [
      { id: 160, text: "заканчиваются на сердечной мышце", isCorrect: false },
      { id: 161, text: "заканчиваются на скелетных мышцах", isCorrect: true },
      { id: 162, text: "заканчиваются на железах", isCorrect: false },
      { id: 163, text: "заканчиваются нервно-мышечным синапсом", isCorrect: true },
      { id: 164, text: "заканчиваются в коже", isCorrect: false }
    ]
  },
  {
    id: 34,
    section: "Занятие 1",
    text: "Промежуточное звено в рефлекторной дуге:",
    options: [
      { id: 165, text: "может отсутствовать", isCorrect: true },
      { id: 166, text: "имеется всегда", isCorrect: false },
      { id: 167, text: "представлено эфферентным нейроном", isCorrect: false },
      { id: 168, text: "представлено афферентным нейроном", isCorrect: false },
      { id: 169, text: "представлено вставочным или вставочными нейронами", isCorrect: true }
    ]
  },
  {
    id: 35,
    section: "Занятие 1",
    text: "В соматической рефлекторной дуге могут быть задействованы следующие нейроны:",
    options: [
      { id: 170, text: "вставочные", isCorrect: true },
      { id: 171, text: "нейросекреторные", isCorrect: false },
      { id: 172, text: "эфферентные", isCorrect: true },
      { id: 173, text: "афферентные", isCorrect: true },
      { id: 174, text: "двигательные симпатические", isCorrect: false }
    ]
  },
  {
    id: 36,
    section: "Занятие 1",
    text: "Какие рога выделяют в спинном мозге (medulla spinalis)?",
    options: [
      { id: 175, text: "задние рога (cornu posterius)", isCorrect: true },
      { id: 176, text: "передние рога (cornu anterius)", isCorrect: true },
      { id: 177, text: "аммоновы рога (cornu ammonis)", isCorrect: false },
      { id: 178, text: "нижние рога (cornu inferius)", isCorrect: false },
      { id: 179, text: "боковые рога (cornu laterale)", isCorrect: true }
    ]
  },
  {
    id: 37,
    section: "Занятие 1",
    text: "В каких сегментах имеются боковые рога (cornu laterale) и какие в них ядра?",
    options: [
      { id: 180, text: "сегменты со II шейного по VIII грудной (C II - Th VIII)", isCorrect: false },
      { id: 181, text: "сегменты с VIII шейного по II поясничный (C VIII - L II)", isCorrect: true },
      { id: 182, text: "сегменты с V шейного по II крестцовый (C V - S II)", isCorrect: false },
      { id: 183, text: "центральное промежуточное вещество (substantia intermedia centralis)", isCorrect: false },
      { id: 184, text: "промежуточное латеральное ядро (nucleus intermedialateralis)", isCorrect: true }
    ]
  },
  {
    id: 38,
    section: "Занятие 1",
    text: "Где лежат чувствительные спинномозговые нейроны и какие это клетки по морфологии?",
    options: [
      { id: 185, text: "задние рога (cornu posterius)", isCorrect: false },
      { id: 186, text: "спинномозговые узлы (ganglion spinale)", isCorrect: true },
      { id: 187, text: "передние рога (cornu anterius)", isCorrect: false },
      { id: 188, text: "ложноуниполярные клетки", isCorrect: true },
      { id: 189, text: "мультиполярные клетки", isCorrect: false }
    ]
  },
  {
    id: 39,
    section: "Занятие 1",
    text: "Какие ядра лежат в задних рогах (cornu posterius) спинного мозга?",
    options: [
      { id: 190, text: "студенистое вещество (substantia gelatinosa)", isCorrect: true },
      { id: 191, text: "собственные ядра (nucleus рroprius)", isCorrect: true },
      { id: 192, text: "промежуточно-латеральное ядро (nucleus intermediolateralis)", isCorrect: false },
      { id: 193, text: "переднемедиальное ядро (nucleus anteromedialis)", isCorrect: false },
      { id: 194, text: "заднее грудное ядро (nucleus thoracicus posterior)", isCorrect: true }
    ]
  },
  {
    id: 40,
    section: "Занятие 1",
    text: "Какие ядра расположены в передних рогах (cornu anterius) спинного мозга?",
    options: [
      { id: 195, text: "переднелатеральное ядро (nucleus anterolateralis)", isCorrect: true },
      { id: 196, text: "переднемедиальное ядро (nucleus anteromedialis)", isCorrect: true },
      { id: 197, text: "заднелатеральное ядро (nucleus posterolateralis)", isCorrect: true },
      { id: 198, text: "заднемедиальное ядро (nucleus posteromedialis)", isCorrect: true },
      { id: 199, text: "центральное ядро (nucleus centralis)", isCorrect: true }
    ]
  },
  {
    id: 41,
    section: "Занятие 1",
    text: "Какие нейроны лежат в задних рогах (cornu posterius) спинного мозга?",
    options: [
      { id: 200, text: "чувствительные нейроны", isCorrect: false },
      { id: 201, text: "вставочные нейроны", isCorrect: true },
      { id: 202, text: "двигательные нейроны", isCorrect: false },
      { id: 203, text: "псевдоуниполярные клетки", isCorrect: false },
      { id: 204, text: "мультиполярные клетки", isCorrect: true }
    ]
  },
  {
    id: 42,
    section: "Занятие 1",
    text: "Какие нейроны лежат в двигательных ядрах передних рогов (сornu anterius) спинного мозга?",
    options: [
      { id: 205, text: "вставочные нейроны", isCorrect: false },
      { id: 206, text: "чувствительные нейроны", isCorrect: false },
      { id: 207, text: "двигательные нейроны", isCorrect: true },
      { id: 208, text: "биполярные клетки", isCorrect: false },
      { id: 209, text: "мультиполярные клетки", isCorrect: true }
    ]
  },
  {
    id: 43,
    section: "Занятие 1",
    text: "Спинномозговой нерв (nervus spinalis) образуется при слиянии:",
    options: [
      { id: 210, text: "передних и боковых канатиков (funiculus anterior et lateralis)", isCorrect: false },
      { id: 211, text: "передних и задних канатиков (funiculus anterior et posterior)", isCorrect: false },
      { id: 212, text: "передних и задних корешков (radix anterior et posterior)", isCorrect: true },
      { id: 213, text: "задних и боковых канатиков (funiculus posterior et lateralis)", isCorrect: false },
      { id: 214, text: "передних и задних ветвей (ramus anterior et posterior)", isCorrect: false }
    ]
  },
  {
    id: 44,
    section: "Занятие 1",
    text: "Длина спинномозгового нерва (nervus spinalis) может быть от:",
    options: [
      { id: 215, text: "0,2 - 1,0 см", isCorrect: false },
      { id: 216, text: "0,5 - 1,5 см", isCorrect: true },
      { id: 217, text: "1,0 - 3,0 см", isCorrect: false },
      { id: 218, text: "3,0 - 5,0 см", isCorrect: false },
      { id: 219, text: "5,0 - 10,0 см", isCorrect: false }
    ]
  },
  {
    id: 45,
    section: "Занятие 1",
    text: "Волоконный состав спинномозгового нерва (nervus spinalis):",
    options: [
      { id: 220, text: "только чувствительные волокна", isCorrect: false },
      { id: 221, text: "только двигательные волокна", isCorrect: false },
      { id: 222, text: "только симпатические волокна", isCorrect: false },
      { id: 223, text: "только чувствительные и симпатические волокна", isCorrect: false },
      { id: 224, text: "чувствительные, двигательные и симпатические волокна", isCorrect: true }
    ]
  },
  {
    id: 46,
    section: "Занятие 1",
    text: "Ветви спинномозгового нерва (nervus spinalis):",
    options: [
      { id: 225, text: "передняя (ramus anterior)", isCorrect: true },
      { id: 226, text: "задняя (ramus posterior)", isCorrect: true },
      { id: 227, text: "верхняя (ramus superior)", isCorrect: false },
      { id: 228, text: "нижняя (ramus inferior)", isCorrect: false },
      { id: 229, text: "менингеальная (ramus meningealis)", isCorrect: true }
    ]
  },
  {
    id: 47,
    section: "Занятие 1",
    text: "В спинномозговом узле лежат тела:",
    options: [
      { id: 230, text: "мотонейронов", isCorrect: false },
      { id: 231, text: "вставочных нейронов", isCorrect: false },
      { id: 232, text: "чувствительных нейронов", isCorrect: true },
      { id: 233, text: "ассоциативных нейронов", isCorrect: false },
      { id: 234, text: "секреторных нейронов", isCorrect: false }
    ]
  },
  {
    id: 48,
    section: "Занятие 1",
    text: "Задний корешок спинномозгового нерва образован:",
    options: [
      { id: 235, text: "аксонами вставочных нейронов", isCorrect: false },
      { id: 236, text: "аксонами чувствительных нейронов", isCorrect: true },
      { id: 237, text: "дендритами чувствительных нейронов", isCorrect: false },
      { id: 238, text: "аксонами двигательных нейронов", isCorrect: false },
      { id: 239, text: "дендритами двигательных нейронов", isCorrect: false }
    ]
  },
  {
    id: 49,
    section: "Занятие 1",
    text: "Передний корешок спинномозгового нерва образован:",
    options: [
      { id: 240, text: "дендритами чувствительных нейронов", isCorrect: false },
      { id: 241, text: "аксонами вегетативных вставочных нейронов", isCorrect: true },
      { id: 242, text: "аксонами двигательных нейронов", isCorrect: true },
      { id: 243, text: "дендритами двигательных нейронов", isCorrect: false },
      { id: 244, text: "аксонами чувствительных нейронов", isCorrect: false }
    ]
  },
  {
    id: 50,
    section: "Занятие 1",
    text: "В белом веществе спинного мозга различают:",
    options: [
      { id: 245, text: "задние канатики (funiculus posterior)", isCorrect: true },
      { id: 246, text: "передний корешок (radix anterior)", isCorrect: false },
      { id: 247, text: "боковые канатики(funiculus lateralis)", isCorrect: true },
      { id: 248, text: "передние канатики (funiculus anterior)", isCorrect: true },
      { id: 249, text: "задний корешок (radix posterior)", isCorrect: false }
    ]
  },
  {
    id: 51,
    section: "Занятие 1",
    text: "В задних канатиках (funiculus posterior) белого вещества спинного мозга проходят:",
    options: [
      { id: 250, text: "тонкий пучок (funiculus gracilis)", isCorrect: true },
      { id: 251, text: "передний корешок (radix anterior)", isCorrect: false },
      { id: 252, text: "клиновидный пучок (funiculus cuneatus)", isCorrect: true },
      { id: 253, text: "задний корешок (radix posterior)", isCorrect: false },
      { id: 254, text: "центральный канал (canalis centralis)", isCorrect: false }
    ]
  },
  {
    id: 52,
    section: "Занятие 1",
    text: "Белое вещество (substantia alba) спинного мозга представлено:",
    options: [
      { id: 255, text: "короткими пучками ассоциативных волокон", isCorrect: true },
      { id: 256, text: "афферентными волокнами", isCorrect: true },
      { id: 257, text: "телами афферентных нейронов", isCorrect: false },
      { id: 258, text: "телами эфферентных нейронов", isCorrect: false },
      { id: 259, text: "эфферентными волокнами", isCorrect: true }
    ]
  },
  {
    id: 53,
    section: "Занятие 1",
    text: "В передних канатиках (funiculus anterior) спинного мозга проходят:",
    options: [
      { id: 260, text: "тонкий пучок (funiculus gracilis)", isCorrect: false },
      { id: 261, text: "клиновидный пучок (funiculus cuneatus)", isCorrect: false },
      { id: 262, text: "передний корково-спинномозговой путь (tractus corticospinalis antgerior)", isCorrect: true },
      { id: 263, text: "крышеспинномозговой путь (tractus tectospinalis)", isCorrect: true },
      { id: 264, text: "латеральный спинно-таламический путь (tractus spinothalamicus lateralis)", isCorrect: false }
    ]
  },
  {
    id: 54,
    section: "Занятие 1",
    text: "Боковой канатик (funiculus lateralis) спинного мозга содержит волокна:",
    options: [
      { id: 265, text: "тонкого пучка (funiculus gracilis)", isCorrect: false },
      { id: 266, text: "латерального спинно-таламического пути (tractus spinothalamicus lateralis)", isCorrect: true },
      { id: 267, text: "клиновидного пучка (funiculus cuneatus)", isCorrect: false },
      { id: 268, text: "переднего корково-спинномозгового пути (tractus corticospinalis anterior)", isCorrect: false },
      { id: 269, text: "крышеспинномозгового пути (tractus tectospinalis)", isCorrect: false }
    ]
  },
  {
    id: 55,
    section: "Занятие 1",
    text: "Тонкий и клиновидный пучки (funiculus gracilis et funiculus cuneatus) - это проводники:",
    options: [
      { id: 270, text: "пирамидной системы", isCorrect: false },
      { id: 271, text: "экстрапирамидной системы", isCorrect: false },
      { id: 272, text: "болевой и температурной чувствительности", isCorrect: false },
      { id: 273, text: "проприоцептивной чувствительности", isCorrect: true },
      { id: 274, text: "интероцептивной чувствительности", isCorrect: false }
    ]
  },
  {
    id: 56,
    section: "Занятие 1",
    text: "Белое вещество (substantia alba) спинного мозга:",
    options: [
      { id: 275, text: "локализуется кнаружи от серого вещества спинного мозга", isCorrect: true },
      { id: 276, text: "образовано телами нейронов", isCorrect: false },
      { id: 277, text: "образовано отростками нейронов", isCorrect: true },
      { id: 278, text: "образует передний, задний и боковые канатики (funiculus anterior, posterior, lateralis)", isCorrect: true },
      { id: 279, text: "в нем расположен центральный канал спинного мозга (canalis centralis)", isCorrect: false }
    ]
  },
  {
    id: 57,
    section: "Занятие 1",
    text: "В спинном мозге выделяют мозговых оболочек:",
    options: [
      { id: 280, text: "4 оболочки", isCorrect: false },
      { id: 281, text: "5 оболочек", isCorrect: false },
      { id: 282, text: "3 оболочки", isCorrect: true },
      { id: 283, text: "1 оболочку", isCorrect: false },
      { id: 284, text: "2 оболочки", isCorrect: false }
    ]
  },
  {
    id: 58,
    section: "Занятие 1",
    text: "Твёрдая мозговая (dura mater spinalis) оболочка спинного мозга расположена:",
    options: [
      { id: 285, text: "в спинномозговом канале (canalis spinalis)", isCorrect: true },
      { id: 286, text: "кнаружи от паутинной оболочки спинного мозга (arachnoidea mater spinalis)", isCorrect: true },
      { id: 287, text: "кнутри от паутинной оболочки спинного мозга (arachnoidea mater spinale)", isCorrect: false },
      { id: 288, text: "кнутри от мягкой оболочки спинного мозга (pia mater spinalis)", isCorrect: false },
      { id: 289, text: "окружает спинномозговой канал (canalis spinalis)", isCorrect: false }
    ]
  },
  {
    id: 59,
    section: "Занятие 1",
    text: "Эпидуральное пространство (spatium epidurale):",
    options: [
      { id: 290, text: "содержит внутреннее позвоночное венозное сплетение (plexus venosus spinalis)", isCorrect: true },
      { id: 291, text: "заполнено кровью", isCorrect: false },
      { id: 292, text: "заполнено спинномозговой жидкостью (liquor cerebrospinalis)", isCorrect: false },
      { id: 293, text: "заполнено жировой клетчаткой", isCorrect: true },
      { id: 294, text: "такое пространство отсутствует", isCorrect: false }
    ]
  },
  {
    id: 60,
    section: "Занятие 1",
    text: "Мягкая оболочка спинного мозга (pia mater spinalis):",
    options: [
      { id: 295, text: "прилежит к спинному мозгу (medulla spinalis)", isCorrect: true },
      { id: 296, text: "прилежит к позвонкам", isCorrect: false },
      { id: 297, text: "образует терминальную нить (filum terminale)", isCorrect: true },
      { id: 298, text: "отделяется от паутинной оболочки подпаутинным пространством (spatium subarachnoideum)", isCorrect: true },
      { id: 299, text: "образует конский хвост (cauda equine)", isCorrect: false }
    ]
  },
  {
    id: 61,
    section: "Занятие 1",
    text: "Подпаутинное пространство (spatium subarachnoideum) заполнено:",
    options: [
      { id: 300, text: "спинномозговой жидкостью (liquor cerebrospinalis)", isCorrect: true },
      { id: 301, text: "содержит внутреннее позвоночное венозное сплетение (plexus venosus spinalis)", isCorrect: false },
      { id: 302, text: "заполнено кровью", isCorrect: false },
      { id: 303, text: "заполнено жировой клетчаткой", isCorrect: false },
      { id: 304, text: "такое пространство отсутствует", isCorrect: false }
    ]
  },
  {
    id: 62,
    section: "Занятие 1",
    text: "Подпаутинное пространство спинного мозга (spatium subarachnoideum):",
    options: [
      { id: 305, text: "содержит внутреннее позвоночное венозное сплетение (plexus venosus spinalis)", isCorrect: false },
      { id: 306, text: "заполнено спинномозговой жидкостью (liquor cerebrospinalis)", isCorrect: true },
      { id: 307, text: "продолжается в подпаутинное пространство головного мозга", isCorrect: true },
      { id: 308, text: "расположено между мягкой и паутинной оболочками", isCorrect: true },
      { id: 309, text: "образует конский хвост (cauda equina)", isCorrect: false }
    ]
  },
  {
    id: 63,
    section: "Занятие 1",
    text: "Твердая мозговая оболочка спинного мозга (dura mater spinalis):",
    options: [
      { id: 310, text: "расположена в спинномозговом канале (canalis spinalis)", isCorrect: true },
      { id: 311, text: "плотно сращена со спинным мозгом (medulla spinalis)", isCorrect: false },
      { id: 312, text: "отделена от надкостницы эпидуральным пространством (spatium epidurale)", isCorrect: true },
      { id: 313, text: "образует терминальную нить (filum terminale)", isCorrect: true },
      { id: 314, text: "образована сосудистыми сплетениями (plexus vasculosus)", isCorrect: false }
    ]
  },
  {
    id: 64,
    section: "Занятие 1",
    text: "Какие пузыри образуются на переднем конце нервной трубки на стадии трех пузырей?",
    options: [
      { id: 315, text: "передний (prosencephalon)", isCorrect: true },
      { id: 316, text: "средний (mesencephalon)", isCorrect: true },
      { id: 317, text: "промежуточный (diencephalon)", isCorrect: false },
      { id: 318, text: "ромбовидный (rhombencephalon)", isCorrect: true },
      { id: 319, text: "конечный (telencephalon)", isCorrect: false }
    ]
  },
  {
    id: 65,
    section: "Занятие 1",
    text: "Какие пузыри образуются на стадии 5 пузырей?",
    options: [
      { id: 320, text: "продолговатый мозг (myelencephalon)", isCorrect: true },
      { id: 321, text: "задний мозг (metencephalon)", isCorrect: true },
      { id: 322, text: "промежуточный мозг (diencephalon)", isCorrect: true },
      { id: 323, text: "ромбовидный мозг (rhombencephalon)", isCorrect: false },
      { id: 324, text: "конечный мозг (telencephalon)", isCorrect: true }
    ]
  },
  {
    id: 66,
    section: "Занятие 1",
    text: "Что развивается из заднего мозгового пузыря (metencephalon) и что является его полостью?",
    options: [
      { id: 325, text: "мост (pons)", isCorrect: true },
      { id: 326, text: "ножки мозга (pedunculi cerebri)", isCorrect: false },
      { id: 327, text: "мозжечок (cerebellum)", isCorrect: true },
      { id: 328, text: "третий желудочек (ventriculus tertius)", isCorrect: false },
      { id: 329, text: "четвертый желудочек (ventriculus quartus)", isCorrect: true }
    ]
  },
  {
    id: 67,
    section: "Занятие 1",
    text: "Что развивается из среднего мозгового пузыря (mesencephalon) и что является его полостью?",
    options: [
      { id: 330, text: "ножки мозга (pedunculi cerebri)", isCorrect: true },
      { id: 331, text: "крыша среднего мозга (tectum mesencephalicum)", isCorrect: true },
      { id: 332, text: "верхний мозговой парус (velum medullare superius)", isCorrect: false },
      { id: 333, text: "водопровод среднего мозга (aqueductus mesencephali)", isCorrect: true },
      { id: 334, text: "третий желудочек (ventriculus tertius)", isCorrect: false }
    ]
  },
  {
    id: 68,
    section: "Занятие 1",
    text: "Что развивается из промежуточного мозга (diencephalon)?",
    options: [
      { id: 335, text: "таламусы (thalamus)", isCorrect: true },
      { id: 336, text: "шишковидное тело (corpus pineale)", isCorrect: true },
      { id: 337, text: "серый бугор (tuber cinereum)", isCorrect: true },
      { id: 338, text: "сосочковые тела (corpus mamillare)", isCorrect: true },
      { id: 339, text: "верхние мозжечковые ножки (pedunculus cerebellaris superior)", isCorrect: false }
    ]
  },
  {
    id: 69,
    section: "Занятие 1",
    text: "Что развивается из конечного мозга (telencephalon) и что является его полостью?",
    options: [
      { id: 340, text: "базальные ядра (nuclei basales)", isCorrect: true },
      { id: 341, text: "полушария мозга (hemispherium cerebri)", isCorrect: true },
      { id: 342, text: "зрительный бугор (thalamus)", isCorrect: false },
      { id: 343, text: "третий желудочек (ventriculus tertius)", isCorrect: false },
      { id: 344, text: "боковые желудочки (ventriculus lateralis)", isCorrect: true }
    ]
  },
  {
    id: 70,
    section: "Занятие 1",
    text: "Что развивается из ромбовидного мозга (rhombencephalon) и что является его полостью?",
    options: [
      { id: 345, text: "мост (pons)", isCorrect: true },
      { id: 346, text: "мозжечок (cerebellum)", isCorrect: true },
      { id: 347, text: "продолговатый мозг (myelencephalon)", isCorrect: true },
      { id: 348, text: "третий желудочек (ventriculus tertius)", isCorrect: false },
      { id: 349, text: "четвертый желудочек (ventriculus quartus)", isCorrect: true }
    ]
  },
  {
    id: 71,
    section: "Занятие 1",
    text: "Что развивается из заднего мозга (metencephalon)?",
    options: [
      { id: 350, text: "мост (pons)", isCorrect: true },
      { id: 351, text: "мозжечок (cerebellum)", isCorrect: true },
      { id: 352, text: "продолговатый мозг (myelencephalon)", isCorrect: false },
      { id: 353, text: "ножки мозга (pedunculi cerebri)", isCorrect: false },
      { id: 354, text: "крыша среднего мозга (tectum mesencephalicum)", isCorrect: false }
    ]
  },
  {
    id: 72,
    section: "Занятие 1",
    text: "Что развивается из продолговатого мозга (myelencephalon)?",
    options: [
      { id: 355, text: "продолговатый мозг (myelencephalon)", isCorrect: true },
      { id: 356, text: "мост (pons)", isCorrect: false },
      { id: 357, text: "мозжечок (cerebellum)", isCorrect: false },
      { id: 358, text: "четвертый желудочек (ventriculus quartus)", isCorrect: true },
      { id: 359, text: "третий желудочек (ventriculus tertius)", isCorrect: false }
    ]
  },
  {
    id: 73,
    section: "Занятие 2",
    text: "На дорсальной поверхности продолговатого мозга (medulla oblongata) находятся:",
    options: [
      { id: 360, text: "оливы (oliva)", isCorrect: false },
      { id: 361, text: "пирамиды (pyramis)", isCorrect: false },
      { id: 362, text: "тонкий пучок (fasciculus gracilis)", isCorrect: true },
      { id: 363, text: "клиновидный пучок (fasciculus cuneatus)", isCorrect: true },
      { id: 364, text: "нижние мозжечковые ножки (pedunculi cerebellares inferiores)", isCorrect: true }
    ]
  },
  {
    id: 74,
    section: "Занятие 2",
    text: "На вентральной поверхности продолговатого мозга (medulla oblongata) находятся:",
    options: [
      { id: 365, text: "оливы (oliva)", isCorrect: true },
      { id: 366, text: "пирамиды (pyramis)", isCorrect: true },
      { id: 367, text: "тонкий пучок (fasciculus gracilis)", isCorrect: false },
      { id: 368, text: "клиновидный пучок (fasciculus cuneatus)", isCorrect: false },
      { id: 369, text: "передняя срединная щель (fissura mediana anterior)", isCorrect: true }
    ]
  },
  {
    id: 75,
    section: "Занятие 2",
    text: "В продолговатом мозге (medulla oblongata) находятся ядра следующих пар черепных нервов:",
    options: [
      { id: 370, text: "VIII пара", isCorrect: true },
      { id: 371, text: "IX пара", isCorrect: true },
      { id: 372, text: "X пара", isCorrect: true },
      { id: 373, text: "XI пара", isCorrect: true },
      { id: 374, text: "XII пара", isCorrect: true }
    ]
  },
  {
    id: 76,
    section: "Занятие 2",
    text: "В продолговатом мозге (medulla oblongata) находятся следующие центры:",
    options: [
      { id: 375, text: "дыхательный", isCorrect: true },
      { id: 376, text: "сердечно-сосудистый", isCorrect: true },
      { id: 377, text: "защитных рефлексов (кашель, чихание)", isCorrect: true },
      { id: 378, text: "пищеварительных рефлексов (глотание, слюноотделение)", isCorrect: true },
      { id: 379, text: "ориентировочных рефлексов", isCorrect: false }
    ]
  },
  {
    id: 77,
    section: "Занятие 2",
    text: "Какие проводящие пути проходят через продолговатый мозг (medulla oblongata)?",
    options: [
      { id: 380, text: "корково-спинномозговой путь (tractus corticospinalis)", isCorrect: true },
      { id: 381, text: "спинно-таламический путь (tractus spinothalamicus)", isCorrect: true },
      { id: 382, text: "тонкий и клиновидный пути (fasciculus gracilis et cuneatus)", isCorrect: true },
      { id: 383, text: "зрительный путь (tractus opticus)", isCorrect: false },
      { id: 384, text: "обонятельный путь (tractus olfactorius)", isCorrect: false }
    ]
  },
  {
    id: 78,
    section: "Занятие 2",
    text: "Границами моста (pons) на вентральной поверхности являются:",
    options: [
      { id: 385, text: "сверху - ножки мозга (pedunculi cerebri)", isCorrect: true },
      { id: 386, text: "снизу - продолговатый мозг (medulla oblongata)", isCorrect: true },
      { id: 387, text: "латерально - средние мозжечковые ножки (pedunculi cerebellares medii)", isCorrect: true },
      { id: 388, text: "латерально - нижние мозжечковые ножки (pedunculi cerebellares inferiores)", isCorrect: false },
      { id: 389, text: "сверху - зрительный перекрест (chiasma opticum)", isCorrect: false }
    ]
  },
  {
    id: 79,
    section: "Занятие 2",
    text: "На вентральной поверхности моста (pons) находятся:",
    options: [
      { id: 390, text: "базилярная борозда (sulcus basilaris)", isCorrect: true },
      { id: 391, text: "пирамидные возвышения", isCorrect: true },
      { id: 392, text: "место выхода V пары черепных нервов", isCorrect: true },
      { id: 393, text: "лицевой бугорок (colliculus facialis)", isCorrect: false },
      { id: 394, text: "верхние мозжечковые ножки (pedunculi cerebellares superiores)", isCorrect: false }
    ]
  },
  {
    id: 80,
    section: "Занятие 2",
    text: "В мосту (pons) находятся ядра следующих пар черепных нервов:",
    options: [
      { id: 395, text: "V пара", isCorrect: true },
      { id: 396, text: "VI пара", isCorrect: true },
      { id: 397, text: "VII пара", isCorrect: true },
      { id: 398, text: "VIII пара", isCorrect: true },
      { id: 399, text: "IX пара", isCorrect: false }
    ]
  },
  {
    id: 81,
    section: "Занятие 2",
    text: "Дорсальная поверхность моста (pons) участвует в образовании:",
    options: [
      { id: 400, text: "дна четвертого желудочка (fossa rhomboidea)", isCorrect: true },
      { id: 401, text: "крыши четвертого желудочка", isCorrect: false },
      { id: 402, text: "водопровода мозга", isCorrect: false },
      { id: 403, text: "верхнего мозгового паруса (velum medullare superius)", isCorrect: false },
      { id: 404, text: "сильвиева водопровода", isCorrect: false }
    ]
  },
  {
    id: 82,
    section: "Занятие 2",
    text: "В состав мозжечка (cerebellum) входят:",
    options: [
      { id: 405, text: "полушария (hemispheria cerebelli)", isCorrect: true },
      { id: 406, text: "червь (vermis)", isCorrect: true },
      { id: 407, text: "клочок (flocculus)", isCorrect: true },
      { id: 408, text: "миндалина (tonsilla cerebelli)", isCorrect: true },
      { id: 409, text: "ножки мозга (pedunculi cerebri)", isCorrect: false }
    ]
  },
  {
    id: 83,
    section: "Занятие 2",
    text: "Ядрами мозжечка (nuclei cerebelli) являются:",
    options: [
      { id: 410, text: "зубчатое ядро (nucleus dentatus)", isCorrect: true },
      { id: 411, text: "пробковидное ядро (nucleus emboliformis)", isCorrect: true },
      { id: 412, text: "шаровидное ядро (nucleus globosus)", isCorrect: true },
      { id: 413, text: "ядро шатра (nucleus fastigii)", isCorrect: true },
      { id: 414, text: "красное ядро (nucleus ruber)", isCorrect: false }
    ]
  },
  {
    id: 84,
    section: "Занятие 2",
    text: "Мозжечок (cerebellum) соединяется с другими отделами мозга при помощи:",
    options: [
      { id: 415, text: "верхних ножек (с средним мозгом)", isCorrect: true },
      { id: 416, text: "средних ножек (с мостом)", isCorrect: true },
      { id: 417, text: "нижних ножек (с продолговатым мозгом)", isCorrect: true },
      { id: 418, text: "передних ножек (с таламусом)", isCorrect: false },
      { id: 419, text: "задних ножек (с спинным мозгом)", isCorrect: false }
    ]
  },
  {
    id: 85,
    section: "Занятие 2",
    text: "Функциями мозжечка (cerebellum) являются:",
    options: [
      { id: 420, text: "координация движений", isCorrect: true },
      { id: 421, text: "поддержание мышечного тонуса", isCorrect: true },
      { id: 422, text: "сохранение равновесия тела", isCorrect: true },
      { id: 423, text: "регуляция вегетативных функций", isCorrect: false },
      { id: 424, text: "высшая нервная деятельность", isCorrect: false }
    ]
  },
  {
    id: 86,
    section: "Занятие 2",
    text: "Четвертый желудочек (ventriculus quartus) сообщается с:",
    options: [
      { id: 425, text: "водопроводом среднего мозга (сверху)", isCorrect: true },
      { id: 426, text: "центральным каналом спинного мозга (снизу)", isCorrect: true },
      { id: 427, text: "подпаутинным пространством (через отверстия Мажанди и Люшка)", isCorrect: true },
      { id: 428, text: "третьим желудочком (напрямую)", isCorrect: false },
      { id: 429, text: "боковыми желудочками (напрямую)", isCorrect: false }
    ]
  },
  {
    id: 87,
    section: "Занятие 2",
    text: "Ромбовидная ямка (fossa rhomboidea) образована дорсальными поверхностями:",
    options: [
      { id: 430, text: "продолговатого мозга", isCorrect: true },
      { id: 431, text: "моста", isCorrect: true },
      { id: 432, text: "среднего мозга", isCorrect: false },
      { id: 433, text: "мозжечка", isCorrect: false },
      { id: 434, text: "промежуточного мозга", isCorrect: false }
    ]
  },
  {
    id: 88,
    section: "Занятие 2",
    text: "В ромбовидной ямке (fossa rhomboidea) выделяют:",
    options: [
      { id: 435, text: "срединную борозду (sulcus medianus)", isCorrect: true },
      { id: 436, text: "медиальное возвышение (eminentia medialis)", isCorrect: true },
      { id: 437, text: "лицевой бугорок (colliculus facialis)", isCorrect: true },
      { id: 438, text: "вестибулярное поле (area vestibularis)", isCorrect: true },
      { id: 439, text: "мозговые полоски (striae medullares)", isCorrect: true }
    ]
  },
  {
    id: 89,
    section: "Занятие 2",
    text: "Крыша четвертого желудочка (tegmen ventriculi quarti) образована:",
    options: [
      { id: 440, text: "верхним мозговым парусом (velum medullare superius)", isCorrect: true },
      { id: 441, text: "нижним мозговым парусом (velum medullare inferius)", isCorrect: true },
      { id: 442, text: "сосудистой основой (tela choroidea)", isCorrect: true },
      { id: 443, text: "мозжечком", isCorrect: true },
      { id: 444, text: "эпифизом", isCorrect: false }
    ]
  },
  {
    id: 90,
    section: "Занятие 2",
    text: "В среднем мозге (mesencephalon) выделяют:",
    options: [
      { id: 445, text: "крышу среднего мозга (tectum mesencephali)", isCorrect: true },
      { id: 446, text: "ножки мозга (pedunculi cerebri)", isCorrect: true },
      { id: 447, text: "водопровод мозга (aqueductus cerebri)", isCorrect: true },
      { id: 448, text: "мост (pons)", isCorrect: false },
      { id: 449, text: "эпифиз (epiphysis)", isCorrect: false }
    ]
  },
  {
    id: 91,
    section: "Занятие 2",
    text: "Крыша среднего мозга (tectum mesencephali) представлена:",
    options: [
      { id: 450, text: "пластинкой четверохолмия (lamina quadrigemina)", isCorrect: true },
      { id: 451, text: "верхними холмиками (подкорковые центры зрения)", isCorrect: true },
      { id: 452, text: "нижними холмиками (подкорковые центры слуха)", isCorrect: true },
      { id: 453, text: "коленчатыми телами", isCorrect: false },
      { id: 454, text: "зрительными буграми", isCorrect: false }
    ]
  },
  {
    id: 92,
    section: "Занятие 2",
    text: "В ножках мозга (pedunculi cerebri) выделяют:",
    options: [
      { id: 455, text: "основание ножки мозга (basis pedunculi)", isCorrect: true },
      { id: 456, text: "покрышку среднего мозга (tegmentum mesencephali)", isCorrect: true },
      { id: 457, text: "черное вещество (substantia nigra)", isCorrect: true },
      { id: 458, text: "красное ядро (nucleus ruber)", isCorrect: true },
      { id: 459, text: "ядра черепных нервов (III, IV пары)", isCorrect: true }
    ]
  },
  {
    id: 93,
    section: "Занятие 2",
    text: "Черное вещество (substantia nigra) относится к:",
    options: [
      { id: 460, text: "экстрапирамидной системе", isCorrect: true },
      { id: 461, text: "пирамидной системе", isCorrect: false },
      { id: 462, text: "лимбической системе", isCorrect: false },
      { id: 463, text: "ретикулярной формации", isCorrect: false },
      { id: 464, text: "зрительному пути", isCorrect: false }
    ]
  },
  {
    id: 94,
    section: "Занятие 2",
    text: "Красное ядро (nucleus ruber) является:",
    options: [
      { id: 465, text: "важным координационным центром экстрапирамидной системы", isCorrect: true },
      { id: 466, text: "центром зрения", isCorrect: false },
      { id: 467, text: "центром слуха", isCorrect: false },
      { id: 468, text: "центром обоняния", isCorrect: false },
      { id: 469, text: "центром вкуса", isCorrect: false }
    ]
  },
  {
    id: 95,
    section: "Занятие 2",
    text: "Водопровод мозга (aqueductus cerebri) соединяет:",
    options: [
      { id: 470, text: "третий и четвертый желудочки", isCorrect: true },
      { id: 471, text: "боковые и третий желудочки", isCorrect: false },
      { id: 472, text: "четвертый желудочек и центральный канал", isCorrect: false },
      { id: 473, text: "подпаутинное пространство и желудочки", isCorrect: false },
      { id: 474, text: "правый и левый боковые желудочки", isCorrect: false }
    ]
  },
  {
    id: 96,
    section: "Занятие 2",
    text: "В среднем мозге (mesencephalon) находятся ядра следующих черепных нервов:",
    options: [
      { id: 475, text: "III пара (глазодвигательный нерв)", isCorrect: true },
      { id: 476, text: "IV пара (блоковый нерв)", isCorrect: true },
      { id: 477, text: "V пара (среднемозговое ядро)", isCorrect: true },
      { id: 478, text: "VI пара", isCorrect: false },
      { id: 479, text: "VII пара", isCorrect: false }
    ]
  },
  {
    id: 97,
    section: "Занятие 2",
    text: "Ретикулярная формация (formatio reticularis) ствола мозга:",
    options: [
      { id: 480, text: "представляет собой сеть нейронов с многочисленными связями", isCorrect: true },
      { id: 481, text: "оказывает активирующее влияние на кору больших полушарий", isCorrect: true },
      { id: 482, text: "участвует в регуляции тонуса скелетных мышц", isCorrect: true },
      { id: 483, text: "регулирует уровень бодрствования и сна", isCorrect: true },
      { id: 484, text: "является специфическим проводящим путем", isCorrect: false }
    ]
  },
  {
    id: 98,
    section: "Занятие 2",
    text: "К экстрапирамидной системе в стволе мозга относятся:",
    options: [
      { id: 485, text: "красное ядро (nucleus ruber)", isCorrect: true },
      { id: 486, text: "черное вещество (substantia nigra)", isCorrect: true },
      { id: 487, text: "ядра оливы", isCorrect: true },
      { id: 488, text: "ядра ретикулярной формации", isCorrect: true },
      { id: 489, text: "пирамиды продолговатого мозга", isCorrect: false }
    ]
  },
  {
    id: 99,
    section: "Занятие 2",
    text: "Какие структуры относятся к промежуточному мозгу (diencephalon)?",
    options: [
      { id: 490, text: "таламический мозг (thalamencephalon)", isCorrect: true },
      { id: 491, text: "гипоталамус (hypothalamus)", isCorrect: true },
      { id: 492, text: "третий желудочек (ventriculus tertius)", isCorrect: true },
      { id: 493, text: "средний мозг (mesencephalon)", isCorrect: false },
      { id: 494, text: "мост (pons)", isCorrect: false }
    ]
  },
  {
    id: 100,
    section: "Занятие 2",
    text: "В состав таламического мозга (thalamencephalon) входят:",
    options: [
      { id: 495, text: "таламус (thalamus)", isCorrect: true },
      { id: 496, text: "эпиталамус (epithalamus)", isCorrect: true },
      { id: 497, text: "метаталамус (metathalamus)", isCorrect: true },
      { id: 498, text: "гипоталамус (hypothalamus)", isCorrect: false },
      { id: 499, text: "субталамус", isCorrect: false }
    ]
  },
  {
    id: 101,
    section: "Занятие 2",
    text: "В состав эпиталамуса (epithalamus) входят:",
    options: [
      { id: 500, text: "шишковидное тело (corpus pineale)", isCorrect: true },
      { id: 501, text: "поводки (habenulae)", isCorrect: true },
      { id: 502, text: "треугольник поводка (trigonum habenulae)", isCorrect: true },
      { id: 503, text: "сосочковые тела (corpus mamillare)", isCorrect: false },
      { id: 504, text: "серый бугор (tuber cinereum)", isCorrect: false }
    ]
  },
  {
    id: 102,
    section: "Занятие 2",
    text: "В состав метаталамуса (metathalamus) входят:",
    options: [
      { id: 505, text: "медиальное коленчатое тело (подкорковый центр слуха)", isCorrect: true },
      { id: 506, text: "латеральное коленчатое тело (подкорковый центр зрения)", isCorrect: true },
      { id: 507, text: "верхние холмики среднего мозга", isCorrect: false },
      { id: 508, text: "нижние холмики среднего мозга", isCorrect: false },
      { id: 509, text: "подушка таламуса", isCorrect: false }
    ]
  },
  {
    id: 103,
    section: "Занятие 2",
    text: "В состав гипоталамуса (hypothalamus) входят:",
    options: [
      { id: 510, text: "зрительный перекрест (chiasma opticum)", isCorrect: true },
      { id: 511, text: "серый бугор (tuber cinereum)", isCorrect: true },
      { id: 512, text: "воронка (infundibulum)", isCorrect: true },
      { id: 513, text: "гипофиз (hypophysis)", isCorrect: true },
      { id: 514, text: "сосочковые тела (corpus mamillare)", isCorrect: true }
    ]
  },
  {
    id: 104,
    section: "Занятие 2",
    text: "Функциями гипоталамуса (hypothalamus) являются:",
    options: [
      { id: 515, text: "высший центр вегетативных функций", isCorrect: true },
      { id: 516, text: "регуляция обмена веществ", isCorrect: true },
      { id: 517, text: "терморегуляция", isCorrect: true },
      { id: 518, text: "регуляция эндокринной системы", isCorrect: true },
      { id: 519, text: "координация движений", isCorrect: false }
    ]
  },
  {
    id: 105,
    section: "Занятие 2",
    text: "Третий желудочек (ventriculus tertius) сообщается с:",
    options: [
      { id: 520, text: "боковыми желудочками (через межжелудочковые отверстия Монро)", isCorrect: true },
      { id: 521, text: "четвертым желудочком (через водопровод мозга)", isCorrect: true },
      { id: 522, text: "подпаутинным пространством (напрямую)", isCorrect: false },
      { id: 523, text: "центральным каналом (напрямую)", isCorrect: false },
      { id: 524, text: "глазным яблоком", isCorrect: false }
    ]
  },
  {
    id: 106,
    section: "Занятие 2",
    text: "Стенками третьего желудочка (ventriculus tertius) являются:",
    options: [
      { id: 525, text: "латеральные - медиальные поверхности таламусов", isCorrect: true },
      { id: 526, text: "нижняя - структуры гипоталамуса", isCorrect: true },
      { id: 527, text: "передняя - терминальная пластинка и столбы свода", isCorrect: true },
      { id: 528, text: "верхняя - сосудистая основа (tela choroidea)", isCorrect: true },
      { id: 529, text: "задняя - эпиталамус", isCorrect: true }
    ]
  },
  {
    id: 107,
    section: "Занятие 3",
    text: "В конечном мозге (telencephalon) выделяют:",
    options: [
      { id: 530, text: "плащ (pallium) или кору", isCorrect: true },
      { id: 531, text: "базальные ядра (nuclei basales)", isCorrect: true },
      { id: 532, text: "белое вещество", isCorrect: true },
      { id: 533, text: "обонятельный мозг (rhinencephalon)", isCorrect: true },
      { id: 534, text: "боковые желудочки (ventriculi laterales)", isCorrect: true }
    ]
  },
  {
    id: 108,
    section: "Занятие 3",
    text: "К базальным ядрам (nuclei basales) относятся:",
    options: [
      { id: 535, text: "хвостатое ядро (nucleus caudatus)", isCorrect: true },
      { id: 536, text: "чечевицеобразное ядро (nucleus lentiformis)", isCorrect: true },
      { id: 537, text: "ограда (claustrum)", isCorrect: true },
      { id: 538, text: "миндалевидное тело (corpus amygdaloideum)", isCorrect: true },
      { id: 539, text: "таламус (thalamus)", isCorrect: false }
    ]
  },
  {
    id: 109,
    section: "Занятие 3",
    text: "Чечевицеобразное ядро (nucleus lentiformis) состоит из:",
    options: [
      { id: 540, text: "скорлупы (putamen)", isCorrect: true },
      { id: 541, text: "бледного шара (globus pallidus)", isCorrect: true },
      { id: 542, text: "головки хвостатого ядра", isCorrect: false },
      { id: 543, text: "хвоста хвостатого ядра", isCorrect: false },
      { id: 544, text: "ограды", isCorrect: false }
    ]
  },
  {
    id: 110,
    section: "Занятие 3",
    text: "Внутренняя капсула (capsula interna) расположена между:",
    options: [
      { id: 545, text: "таламусом и чечевицеобразным ядром", isCorrect: true },
      { id: 546, text: "хвостатым и чечевицеобразным ядрами", isCorrect: true },
      { id: 547, text: "чечевицеобразным ядром и оградой", isCorrect: false },
      { id: 548, text: "оградой и корой островка", isCorrect: false },
      { id: 549, text: "двумя таламусами", isCorrect: false }
    ]
  },
  {
    id: 111,
    section: "Занятие 3",
    text: "В составе внутренней капсулы (capsula interna) выделяют:",
    options: [
      { id: 550, text: "переднюю ножку (crus anterius)", isCorrect: true },
      { id: 551, text: "колено (genu)", isCorrect: true },
      { id: 552, text: "заднюю ножку (crus posterius)", isCorrect: true },
      { id: 553, text: "верхнюю ножку", isCorrect: false },
      { id: 554, text: "нижнюю ножку", isCorrect: false }
    ]
  },
  {
    id: 112,
    section: "Занятие 3",
    text: "Через колено внутренней капсулы проходит:",
    options: [
      { id: 555, text: "корково-ядерный путь (tractus corticonuclearis)", isCorrect: true },
      { id: 556, text: "корково-спинномозговой путь", isCorrect: false },
      { id: 557, text: "зрительная лучистость", isCorrect: false },
      { id: 558, text: "слуховая лучистость", isCorrect: false },
      { id: 559, text: "таламические лучистости", isCorrect: false }
    ]
  },
  {
    id: 113,
    section: "Занятие 3",
    text: "В конечном мозге выделяют следующие доли:",
    options: [
      { id: 560, text: "лобная (lobus frontalis)", isCorrect: true },
      { id: 561, text: "теменная (lobus parietalis)", isCorrect: true },
      { id: 562, text: "затылочная (lobus occipitalis)", isCorrect: true },
      { id: 563, text: "височная (lobus temporalis)", isCorrect: true },
      { id: 564, text: "островок (insula)", isCorrect: true }
    ]
  },
  {
    id: 114,
    section: "Занятие 3",
    text: "В лобной доле (lobus frontalis) находятся:",
    options: [
      { id: 565, text: "предцентральная извилина (моторный центр)", isCorrect: true },
      { id: 566, text: "верхняя, средняя и нижняя лобные извилины", isCorrect: true },
      { id: 567, text: "центр Брока (двигательный центр речи)", isCorrect: true },
      { id: 568, text: "постцентральная извилина", isCorrect: false },
      { id: 569, text: "верхняя височная извилина", isCorrect: false }
    ]
  },
  {
    id: 115,
    section: "Занятие 3",
    text: "В теменной доле (lobus parietalis) находятся:",
    options: [
      { id: 570, text: "постцентральная извилина (центр кожной чувствительности)", isCorrect: true },
      { id: 571, text: "верхняя теменная долька", isCorrect: true },
      { id: 572, text: "нижняя теменная долька (надкраевая и угловая извилины)", isCorrect: true },
      { id: 573, text: "предцентральная извилина", isCorrect: false },
      { id: 574, text: "шпорная борозда", isCorrect: false }
    ]
  },
  {
    id: 116,
    section: "Занятие 3",
    text: "В височной доле (lobus temporalis) находятся:",
    options: [
      { id: 575, text: "верхняя, средняя и нижняя височные извилины", isCorrect: true },
      { id: 576, text: "извилины Гешля (корковый центр слуха)", isCorrect: true },
      { id: 577, text: "центр Вернике (сенсорный центр речи)", isCorrect: true },
      { id: 578, text: "гиппокамп (на медиальной поверхности)", isCorrect: true },
      { id: 579, text: "парацентральная долька", isCorrect: false }
    ]
  },
  {
    id: 117,
    section: "Занятие 3",
    text: "В затылочной доле (lobus occipitalis) находятся:",
    options: [
      { id: 580, text: "шпорная борозда (sulcus calcarinus)", isCorrect: true },
      { id: 581, text: "клин (cuneus)", isCorrect: true },
      { id: 582, text: "язычная извилина (gyrus lingualis)", isCorrect: true },
      { id: 583, text: "корковый центр зрения", isCorrect: true },
      { id: 584, text: "центр Брока", isCorrect: false }
    ]
  },
  {
    id: 118,
    section: "Занятие 3",
    text: "К белому веществу полушарий относятся:",
    options: [
      { id: 585, text: "ассоциативные волокна (соединяют участки одной доли)", isCorrect: true },
      { id: 586, text: "комиссуральные волокна (мозолистое тело, спайки)", isCorrect: true },
      { id: 587, text: "проекционные волокна (внутренняя капсула)", isCorrect: true },
      { id: 588, text: "базальные ядра", isCorrect: false },
      { id: 589, text: "кора больших полушарий", isCorrect: false }
    ]
  },
  {
    id: 119,
    section: "Занятие 3",
    text: "Боковые желудочки (ventriculi laterales) имеют:",
    options: [
      { id: 590, text: "центральную часть (в теменной доле)", isCorrect: true },
      { id: 591, text: "передний рог (в лобной доле)", isCorrect: true },
      { id: 592, text: "задний рог (в затылочной доле)", isCorrect: true },
      { id: 593, text: "нижний рог (в височной доле)", isCorrect: true },
      { id: 594, text: "медиальный рог", isCorrect: false }
    ]
  }
];
