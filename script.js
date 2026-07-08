const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// ====== ЛОКАЛИЗАЦИЯ: EN / DE / PL / RU ======
// Название игры сознательно не переводится ни на один язык, включая русский —
// оно остаётся в оригинальном английском написании везде.
const LANG = {
en: {
    menu_subtitle: 'TRAINING GROUND «DRESNYA-01»',
    menu_lore: "Fog rolled over Block 01 at 03:14 and never lifted. By dawn, Command had gone silent on every channel. Something now walks between the panel towers, wearing the shapes of the people who used to live there.",
    difficulty_title: '⚔️ Difficulty Level',
    diff_easy: 'Easy', diff_normal: 'Normal', diff_hard: 'Hard',
    diff_desc_easy: 'Fewer enemies, more ammo. For reconnaissance.',
    diff_desc_normal: 'Standard range. No mercy given.',
    diff_desc_hard: 'Hordes, speed, and an ammo famine.',
    ctrl_wasd: 'Movement', ctrl_shift: 'Sprint (uses stamina)', ctrl_lmb: 'Shoot / Barrels',
    ctrl_rmb: 'Melee strike', ctrl_space: 'Reload / Eject shells', ctrl_q: 'Switch weapon',
    ctrl_e: 'Medkit (heal)', ctrl_f: 'Open crate',
    wave_loading: 'Loading...', health_label: 'UNIFORM CONDITION', log_system_ready: 'SYSTEM READY',
    countdown_title: 'Redeployment in',
    death_title: 'YOU DIED', death_text: "Rookie mistake — they found you before you could close the bolt.",
    retry_btn: 'RETRY', menu_btn: 'MAIN MENU',
    section_howto: '⌨️ HOW TO PLAY', section_weapon: '⚙️ WEAPON IN HAND', section_ammo: '📦 AMMO SUPPLY',
    hint_moves: 'MOVES', hint_sprint: 'SPRINT', hint_switch: 'SWITCH WEAPON', hint_shoot: 'SHOOT / BARRELS', hint_melee: 'MELEE STRIKE', hint_reload: 'RELOAD', hint_medkit: 'MEDKIT', hint_crate: 'OPEN CRATE',
    inv_762: '7.62 MM', inv_12ga: '12 GAUGE', inv_medkits: 'MEDKITS',
    shotgun_mag_title: 'KS-23 MAGAZINE',
    wave_type_standard: 'STANDARD', wave_type_fast: 'FAST', wave_type_tanky: 'TANKY', wave_type_ranged: 'RANGED',
    wave_title: '🌊 WAVE #{n} ({type})', wave_cleared: 'Cleared. Waiting...', wave_entities: 'Entities in the fog: {n}',
    weapon_revolver: 'Nagant', weapon_shotgun: 'TOZ-34',
    log_crate_open: '📦 CRATE OPENED!',
    log_setup: '⚙️ WEAPON SETUP', log_resume: '🎬 BACK IN ACTION. WAVE INITIATED',
    log_weapon_switch: '⚔️ Equipped: {weapon}',
    log_shell_ejected_chamber: '💨 Casing ejected from chamber #{idx}',
    log_no_ammo_rev: '⚠️ OUT OF 7.62 CALIBER!',
    log_chamber_loaded_click: '⚡ Slot #{idx} loaded with a round',
    log_no_ammo_sg: '⚠️ SHELL RESERVE EMPTY!',
    log_shell_chamber_direct: '🔴 Shell loaded straight into the breech',
    log_shell_tube: '🔴 Fed into magazine: slot #{idx}',
    log_no_ammo_all: '⚠️ OUT OF AMMO!',
    log_chamber_loaded_reload: '⚡ Chamber #{idx} loaded',
    log_all_chambers_loaded: '⚠️ All chambers already loaded!',
    log_all_ejected: '💨 All casings ejected!',
    log_mag_empty: '⚠️ MAGAZINE EMPTY!',
    log_breech_loaded: '💥 Breech loaded',
    log_tube_loaded_reload: '⛓️ Magazine: slot #{idx} loaded',
    log_shotgun_full: '⚠️ Shotgun fully loaded!',
    log_barrel_explosion: '🔥 HEAVY BARREL EXPLOSION!',
    log_explosion_grazed: '💥 THE BLAST CLIPPED YOU!',
    log_pickup_ammo_rev: '🪙 Picked up: 7.62mm rounds (+6)',
    log_pickup_ammo_sg: '🔴 Picked up: 12 gauge shells (+3)',
    log_pickup_medkit_auto: '🩹 Medkit auto-applied (+1 HP)',
    log_pickup_medkit_stored: '🩹 Medkit stored in pouch',
    log_pickup_energy: '⚡ ENERGY DRINK! Unlimited stamina for 5 seconds!',
    log_medkit_used: '🩹 Bandage used (+1 HP)',
    log_no_stamina_melee: '⚠️ NOT ENOUGH STAMINA TO STRIKE',
    log_melee_hit: '👊 BUTT-STOCK STRIKE!',
    log_kill_melee: '💀 Entity eliminated by melee',
    log_shot_fired: '💥 BANG!',
    log_misfire_spent: '☠️ *CLICK* Misfire, casing already spent...',
    log_misfire_empty: '☠️ *CLICK* Empty chamber...',
    log_shotgun_boom: '🔥 SHOTGUN ROAR!',
    log_bolt_cycled: '⚙️ Bolt cycled: round chambered',
    log_shotgun_empty: "❌ *CLACK* Barrel's empty!",
    log_wave_start: '📢 WAVE {n} HAS SEALED OFF THE AREA!',
    log_zone_cleared: '⏱️ ZONE CLEARED. PREPARE FOR TRANSFER',
    log_kill_generic: '💀 Entity eliminated',
    log_player_hit_melee: '⚠️ UNIFORM DAMAGED IN MELEE! ENEMY RETREATING...',
    log_game_start: '🎬 WAVE INITIATED. GOOD LUCK.',
    log_kidney_burst: '🟢 TOXIC BURST! GAS SPREADING ACROSS THE GROUND!',
    log_kidney_hit_player: '🟢 THE TOXIC BLAST CAUGHT YOU!',
    log_poison_player: '🤢 POISON EATS AT YOUR UNIFORM! (-1 HP)',
    log_thrown_hit: '🤮 A THROWN PROJECTILE HIT YOU!',
    log_no_weapon_yet: '🔪 Knife only — find a weapon crate first!',
    log_crate_revolver_nearby: '📦 A revolver crate was left somewhere nearby...',
    log_crate_shotgun_nearby: '📦 A shotgun crate was left somewhere nearby...',
    log_pickup_revolver: '🔫 Nagant retrieved! Equipped.',
    log_pickup_shotgun: '🔫 Shotgun secured! Equipped.',
    log_boss_incoming: '⚠️ SOMETHING HUGE HAS ENTERED THE ZONE',
    log_boss_defeated: '🏆 THE ENTITY HAS FALLEN. THE ZONE IS CLEAR.',
    wave_type_boss: 'BOSS',
    victory_title: 'ZONE CLEARED',
    victory_text: "The entity has fallen. Command may finally answer the radio again.",
    melee_only_label: 'KNIFE ONLY — FIND A WEAPON CRATE'
},
de: {
    menu_subtitle: 'ÜBUNGSGELÄNDE „DRESNJA-01“',
    menu_lore: "Um 03:14 Uhr zog der Nebel über Block 01 und hob sich nie wieder. Bei Tagesanbruch schwieg die Zentrale auf allen Kanälen. Etwas geht jetzt zwischen den Plattenbauten umher — in der Gestalt jener, die einst dort wohnten.",
    difficulty_title: '⚔️ Schwierigkeitsgrad',
    diff_easy: 'Leicht', diff_normal: 'Normal', diff_hard: 'Schwer',
    diff_desc_easy: 'Weniger Gegner, mehr Munition. Für die Aufklärung.',
    diff_desc_normal: 'Standard-Übungsgelände. Keine Gnade.',
    diff_desc_hard: 'Horden, Tempo und Munitionsknappheit.',
    ctrl_wasd: 'Bewegung', ctrl_shift: 'Sprint (verbraucht Ausdauer)', ctrl_lmb: 'Schießen / Fässer',
    ctrl_rmb: 'Nahkampfschlag', ctrl_space: 'Nachladen / Hülsen auswerfen', ctrl_q: 'Waffe wechseln',
    ctrl_e: 'Verbandskasten (heilen)', ctrl_f: 'Kiste öffnen',
    wave_loading: 'Wird geladen...', health_label: 'ZUSTAND DER UNIFORM', log_system_ready: 'SYSTEM BEREIT',
    countdown_title: 'Verlegung in',
    death_title: 'DU BIST TOT', death_text: "Anfängerfehler — sie haben dich gefunden, bevor du den Verschluss schließen konntest.",
    retry_btn: 'NEU STARTEN', menu_btn: 'HAUPTMENÜ',
    section_howto: '⌨️ SO SPIELT MAN', section_weapon: '⚙️ WAFFE IN DER HAND', section_ammo: '📦 MUNITIONSVORRAT',
    hint_moves: 'BEWEGEN', hint_sprint: 'SPRINT', hint_switch: 'WAFFE WECHSELN', hint_shoot: 'SCHIESSEN / FÄSSER', hint_melee: 'NAHKAMPF', hint_reload: 'NACHLADEN', hint_medkit: 'VERBANDSKASTEN', hint_crate: 'KISTE ÖFFNEN',
    inv_762: '7,62 MM', inv_12ga: 'KAL. 12', inv_medkits: 'VERBANDSKÄSTEN',
    shotgun_mag_title: 'KS-23 MAGAZIN',
    wave_type_standard: 'STANDARD', wave_type_fast: 'SCHNELL', wave_type_tanky: 'PANZER', wave_type_ranged: 'FERNKAMPF',
    wave_title: '🌊 WELLE Nr. {n} ({type})', wave_cleared: 'Gesäubert. Warten...', wave_entities: 'Wesen im Nebel: {n}',
    weapon_revolver: 'Nagant', weapon_shotgun: 'TOZ-34',
    log_crate_open: '📦 KISTE GEÖFFNET!',
    log_setup: '⚙️ WAFFEN-EINRICHTUNG', log_resume: '🎬 ZURÜCK IM EINSATZ. WELLE GESTARTET',
    log_weapon_switch: '⚔️ Ausgerüstet: {weapon}',
    log_shell_ejected_chamber: '💨 Hülse aus Kammer Nr. {idx} ausgeworfen',
    log_no_ammo_rev: '⚠️ KEIN KALIBER 7.62!',
    log_chamber_loaded_click: '⚡ Kammer Nr. {idx} mit Patrone versehen',
    log_no_ammo_sg: '⚠️ SCHROTVORRAT LEER!',
    log_shell_chamber_direct: '🔴 Patrone direkt ins Patronenlager geladen',
    log_shell_tube: '🔴 Zuführung ins Magazin: Zelle Nr. {idx}',
    log_no_ammo_all: '⚠️ KEINE MUNITION MEHR!',
    log_chamber_loaded_reload: '⚡ Kammer Nr. {idx} geladen',
    log_all_chambers_loaded: '⚠️ Alle Kammern bereits geladen!',
    log_all_ejected: '💨 Alle Hülsen ausgeworfen!',
    log_mag_empty: '⚠️ MAGAZIN LEER!',
    log_breech_loaded: '💥 Patronenlager geladen',
    log_tube_loaded_reload: '⛓️ Magazin: Platz Nr. {idx} geladen',
    log_shotgun_full: '⚠️ Schrotflinte vollständig geladen!',
    log_barrel_explosion: '🔥 SCHWERE FASSEXPLOSION!',
    log_explosion_grazed: '💥 DIE EXPLOSION HAT DICH GESTREIFT!',
    log_pickup_ammo_rev: '🪙 Aufgenommen: 7,62-mm-Patronen (+6)',
    log_pickup_ammo_sg: '🔴 Aufgenommen: Kaliber-12-Schrot (+3)',
    log_pickup_medkit_auto: '🩹 Verbandskasten automatisch angewendet (+1 LP)',
    log_pickup_medkit_stored: '🩹 Verbandskasten in der Tasche verstaut',
    log_pickup_energy: '⚡ ENERGY-DRINK! 5 Sekunden unbegrenzte Ausdauer!',
    log_medkit_used: '🩹 Verband verbraucht (+1 LP)',
    log_no_stamina_melee: '⚠️ NICHT GENUG KRAFT FÜR EINEN SCHLAG',
    log_melee_hit: '👊 SCHLAG MIT DEM KOLBEN!',
    log_kill_melee: '💀 Wesen im Nahkampf eliminiert',
    log_shot_fired: '💥 KNALL!',
    log_misfire_spent: '☠️ *KLICK* Fehlzündung, Hülse bereits verschossen...',
    log_misfire_empty: '☠️ *KLICK* Leere Kammer...',
    log_shotgun_boom: '🔥 DONNER DER SCHROTFLINTE!',
    log_bolt_cycled: '⚙️ Verschluss betätigt: Patrone eingeführt',
    log_shotgun_empty: '❌ *KLACK* Lauf ist leer!',
    log_wave_start: '📢 WELLE {n} HAT DAS GEBIET ABGERIEGELT!',
    log_zone_cleared: '⏱️ ZONE GESÄUBERT. AUF DEN ÜBERGANG VORBEREITEN',
    log_kill_generic: '💀 Wesen eliminiert',
    log_player_hit_melee: '⚠️ UNIFORM IM NAHKAMPF BESCHÄDIGT! GEGNER ZIEHT SICH ZURÜCK...',
    log_game_start: '🎬 WELLE GESTARTET. VIEL GLÜCK.',
    log_kidney_burst: '🟢 GIFTEXPLOSION! GAS BREITET SICH AM BODEN AUS!',
    log_kidney_hit_player: '🟢 DIE GIFTEXPLOSION HAT DICH GETROFFEN!',
    log_poison_player: '🤢 GIFT ZERSETZT DIE UNIFORM! (-1 LP)',
    log_thrown_hit: '🤮 EIN WURFGESCHOSS HAT DICH GETROFFEN!'
},
pl: {
    menu_subtitle: 'POLIGON „DRIEŚNIA-01”',
    menu_lore: "Mgła nadciągnęła nad Blok 01 o 3:14 i nigdy nie opadła. O świcie dowództwo zamilkło na wszystkich kanałach. Coś chodzi teraz między blokami, przybierając kształty ludzi, którzy kiedyś tu mieszkali.",
    difficulty_title: '⚔️ Poziom trudności',
    diff_easy: 'Łatwy', diff_normal: 'Normalny', diff_hard: 'Trudny',
    diff_desc_easy: 'Mniej wrogów, więcej amunicji. Do rozpoznania.',
    diff_desc_normal: 'Standardowy poligon. Żadnej taryfy ulgowej.',
    diff_desc_hard: 'Tłumy, szybkość i głód amunicji.',
    ctrl_wasd: 'Ruch', ctrl_shift: 'Bieg (zużywa staminę)', ctrl_lmb: 'Strzał / Beczki',
    ctrl_rmb: 'Cios wręcz', ctrl_space: 'Przeładowanie / Wyrzut łusek', ctrl_q: 'Zmiana broni',
    ctrl_e: 'Apteczka (leczenie)', ctrl_f: 'Otwórz skrzynię',
    wave_loading: 'Ładowanie...', health_label: 'STAN MUNDURU', log_system_ready: 'SYSTEM GOTOWY',
    countdown_title: 'Przegrupowanie za',
    death_title: 'ZGINĄŁEŚ', death_text: "Błąd żółtodzioba — znaleźli cię, zanim zdążyłeś zamknąć zamek.",
    retry_btn: 'PONÓW', menu_btn: 'MENU GŁÓWNE',
    section_howto: '⌨️ JAK GRAĆ', section_weapon: '⚙️ BROŃ W DŁONI', section_ammo: '📦 ZAPAS AMUNICJI',
    hint_moves: 'RUCH', hint_sprint: 'SPRINT', hint_switch: 'ZMIANA BRONI', hint_shoot: 'STRZAŁ / BECZKI', hint_melee: 'ATAK WRĘCZ', hint_reload: 'PRZEŁADOWANIE', hint_medkit: 'APTECZKA', hint_crate: 'OTWÓRZ SKRZYNIĘ',
    inv_762: '7,62 MM', inv_12ga: 'KAL. 12', inv_medkits: 'APTECZKI',
    shotgun_mag_title: 'MAGAZYNEK KS-23',
    wave_type_standard: 'STANDARD', wave_type_fast: 'SZYBKI', wave_type_tanky: 'PANCERNY', wave_type_ranged: 'DYSTANSOWY',
    wave_title: '🌊 FALA nr {n} ({type})', wave_cleared: 'Oczyszczono. Oczekiwanie...', wave_entities: 'Istoty we mgle: {n}',
    weapon_revolver: 'Nagant', weapon_shotgun: 'TOZ-34',
    log_crate_open: '📦 SKRZYNIA OTWARTA!',
    log_setup: '⚙️ USTAWIANIE BRONI', log_resume: '🎬 ZNÓW W AKCJI. FALA URUCHOMIONA',
    log_weapon_switch: '⚔️ Wyposażono: {weapon}',
    log_shell_ejected_chamber: '💨 Łuska wyrzucona z komory nr {idx}',
    log_no_ammo_rev: '⚠️ BRAK KALIBRU 7.62!',
    log_chamber_loaded_click: '⚡ Komora nr {idx} zaopatrzona w nabój',
    log_no_ammo_sg: '⚠️ ZAPAS ŚRUTU PUSTY!',
    log_shell_chamber_direct: '🔴 Nabój załadowany bezpośrednio do komory',
    log_shell_tube: '🔴 Podanie do magazynka: gniazdo nr {idx}',
    log_no_ammo_all: '⚠️ BRAK AMUNICJI!',
    log_chamber_loaded_reload: '⚡ Komora nr {idx} załadowana',
    log_all_chambers_loaded: '⚠️ Wszystkie komory już załadowane!',
    log_all_ejected: '💨 Wszystkie łuski wyrzucone!',
    log_mag_empty: '⚠️ MAGAZYNEK PUSTY!',
    log_breech_loaded: '💥 Komora nabojowa załadowana',
    log_tube_loaded_reload: '⛓️ Magazynek: gniazdo nr {idx} załadowane',
    log_shotgun_full: '⚠️ Strzelba w pełni załadowana!',
    log_barrel_explosion: '🔥 CIĘŻKI WYBUCH BECZKI!',
    log_explosion_grazed: '💥 WYBUCH CIĘ OTARŁ!',
    log_pickup_ammo_rev: '🪙 Zebrano: naboje 7,62 mm (+6)',
    log_pickup_ammo_sg: '🔴 Zebrano: naboje kal. 12 (+3)',
    log_pickup_medkit_auto: '🩹 Apteczka użyta automatycznie (+1 PŻ)',
    log_pickup_medkit_stored: '🩹 Apteczka schowana do sakwy',
    log_pickup_energy: '⚡ NAPÓJ ENERGETYCZNY! 5 sekund nielimitowanej staminy!',
    log_medkit_used: '🩹 Zużyto bandaż (+1 PŻ)',
    log_no_stamina_melee: '⚠️ ZA MAŁO SIŁ NA CIOS',
    log_melee_hit: '👊 CIOS KOLBĄ!',
    log_kill_melee: '💀 Istota zlikwidowana ciosem',
    log_shot_fired: '💥 BUM!',
    log_misfire_spent: '☠️ *KLIK* Niewypał, łuska już strzelona...',
    log_misfire_empty: '☠️ *KLIK* Pusta komora...',
    log_shotgun_boom: '🔥 HUK STRZELBY!',
    log_bolt_cycled: '⚙️ Zamek przeładowany: nabój dosłany',
    log_shotgun_empty: '❌ *KLIK* Lufa pusta!',
    log_wave_start: '📢 FALA {n} OTOCZYŁA TEREN!',
    log_zone_cleared: '⏱️ STREFA OCZYSZCZONA. PRZYGOTUJ SIĘ DO PRZEJŚCIA',
    log_kill_generic: '💀 Istota zlikwidowana',
    log_player_hit_melee: '⚠️ MUNDUR USZKODZONY W WALCE WRĘCZ! WRÓG SIĘ WYCOFUJE...',
    log_game_start: '🎬 FALA URUCHOMIONA. POWODZENIA.',
    log_kidney_burst: '🟢 TOKSYCZNY WYBUCH! GAZ ROZLEWA SIĘ PO ZIEMI!',
    log_kidney_hit_player: '🟢 TOKSYCZNY WYBUCH CIĘ DOSIĘGŁ!',
    log_poison_player: '🤢 TRUCIZNA NADŻERA MUNDUR! (-1 PŻ)',
    log_thrown_hit: '🤮 TRAFIŁ CIĘ RZUCONY POCISK!'
},
ru: {
    menu_subtitle: 'ПОЛИГОН «ДРЕСНЯ-01»',
    menu_lore: "Туман лёг на квартал №1 в 03:14 и больше не рассеивался. К рассвету штаб замолчал на всех частотах. Теперь между панельными домами бродит нечто, носящее облики тех, кто здесь когда-то жил.",
    difficulty_title: '⚔️ Уровень сложности',
    diff_easy: 'Лёгко', diff_normal: 'Норма', diff_hard: 'Тяжело',
    diff_desc_easy: 'Меньше врагов, больше патронов. Для разведки.',
    diff_desc_normal: 'Стандартный полигон. Никаких поблажек.',
    diff_desc_hard: 'Толпы, скорость и голод по патронам.',
    ctrl_wasd: 'Движение', ctrl_shift: 'Бег (тратит стамину)', ctrl_lmb: 'Выстрел / Бочки',
    ctrl_rmb: 'Удар в ближнем бою', ctrl_space: 'Перезарядка / Выброс гильз', ctrl_q: 'Смена оружия',
    ctrl_e: 'Аптечка (лечение)', ctrl_f: 'Открыть ящик',
    wave_loading: 'Загрузка...', health_label: 'СОСТОЯНИЕ КИТЕЛЯ', log_system_ready: 'СИСТЕМА ГОТОВА',
    countdown_title: 'Передислокация через',
    death_title: 'Ю ДЕД !', death_text: "Лох, они нашли вас до того, как вы успели закрыть затвор.",
    retry_btn: 'ЗАНОВО', menu_btn: 'В ГЛАВНОЕ МЕНЮ',
    section_howto: '⌨️ КАК ИГРАТЬ', section_weapon: '⚙️ ОРУЖИЕ В РУКАХ', section_ammo: '📦 ПОДРЯДНЫЙ СНАРЯД',
    hint_moves: 'ДВИЖЕНИЕ', hint_sprint: 'РЫВОК', hint_switch: 'СМЕНА ОРУЖИЯ', hint_shoot: 'ВЫСТРЕЛ / БОЧКИ', hint_melee: 'УДАР В БЛИЖНЕМ БОЮ', hint_reload: 'ПЕРЕЗАРЯДКА', hint_medkit: 'АПТЕЧКА', hint_crate: 'ОТКРЫТЬ ЯЩИК',
    inv_762: '7.62 ММ', inv_12ga: '12 КАЛИБР', inv_medkits: 'АПТЕЧКИ',
    shotgun_mag_title: 'МАГАЗИН КС-23',
    wave_type_standard: 'СТАНДАРТ', wave_type_fast: 'БЫСТРЫЕ', wave_type_tanky: 'ТЯЖЁЛЫЕ', wave_type_ranged: 'МЕТАТЕЛИ',
    wave_title: '🌊 ВОЛНА №{n} ({type})', wave_cleared: 'Очищено. Ожидание...', wave_entities: 'Сущностей в тумане: {n}',
    weapon_revolver: 'Наган', weapon_shotgun: 'ТОЗ-34',
    log_crate_open: '📦 ЯЩИК ОТКРЫТ!',
    log_setup: '⚙️ НАСТРОЙКА ОРУЖИЯ', log_resume: '🎬 СНОВА В СТРОЮ. ВОЛНА ИНИЦИИРОВАНА',
    log_weapon_switch: '⚔️ Взят: {weapon}',
    log_shell_ejected_chamber: '💨 Гильза извлечена из каморы №{idx}',
    log_no_ammo_rev: '⚠️ НЕТ КАЛИБРА 7.62!',
    log_chamber_loaded_click: '⚡ Слот №{idx} обеспечен патроном',
    log_no_ammo_sg: '⚠️ РЕЗЕРВ ДРОБИ ПУСТ!',
    log_shell_chamber_direct: '🔴 Патрон вставлен напрямую в казенник',
    log_shell_tube: '🔴 Подача в магазин: ячейка №{idx}',
    log_no_ammo_all: '⚠️ ПАТРОНЫ КОНЧИЛИСЬ!',
    log_chamber_loaded_reload: '⚡ Камора №{idx} заряжена',
    log_all_chambers_loaded: '⚠️ Все каморы уже заряжены!',
    log_all_ejected: '💨 Все гильзы извлечены!',
    log_mag_empty: '⚠️ МАГАЗИН ПУСТ!',
    log_breech_loaded: '💥 Казенник заряжен',
    log_tube_loaded_reload: '⛓️ Магазин: слот №{idx} заряжен',
    log_shotgun_full: '⚠️ Дробовик полностью заряжен!',
    log_barrel_explosion: '🔥 ТЯЖЕЛЫЙ ВЗРЫВ БОЧКИ!',
    log_explosion_grazed: '💥 ВАС КАСАТЕЛЬНО ЗАДЕЛО ВЗРЫВОМ!',
    log_pickup_ammo_rev: '🪙 Взято: Снаряды 7.62 мм (+6)',
    log_pickup_ammo_sg: '🔴 Взято: Дробь 12 калибра (+3)',
    log_pickup_medkit_auto: '🩹 Аптечка применена автоматически (+1 ОЗ)',
    log_pickup_medkit_stored: '🩹 Аптечка уложена в подсумок',
    log_pickup_energy: '⚡ ЭНЕРГЕТИК! Безлимитная стамина на 5 секунд!',
    log_medkit_used: '🩹 Израсходован бинт (+1 ОЗ)',
    log_no_stamina_melee: '⚠️ НЕДОСТАТОЧНО СИЛ ДЛЯ УДАРА',
    log_melee_hit: '👊 УДАР ПРИКЛАДОМ!',
    log_kill_melee: '💀 Сущность ликвидирована ударом',
    log_shot_fired: '💥 БАХ!',
    log_misfire_spent: '☠️ *ЩЕЛК* Осечка, гильза уже стреляна...',
    log_misfire_empty: '☠️ *ЩЕЛК* Пустая камора...',
    log_shotgun_boom: '🔥 ГРОХОТ ДРОБОВИКА!',
    log_bolt_cycled: '⚙️ Затвор отведен: патрон дослан',
    log_shotgun_empty: '❌ *КЛУЦ* В стволе пусто!',
    log_wave_start: '📢 ВОЛНА {n} ОЦЕПИЛА ТЕРРИТОРИЮ!',
    log_zone_cleared: '⏱️ ЗОНА ОЧИЩЕНА. ПРИГОТОВИТЬСЯ К ПЕРЕХОДУ',
    log_kill_generic: '💀 Сущность ликвидирована',
    log_player_hit_melee: '⚠️ КИТЕЛЬ ПОВРЕЖДЕН В БЛИЖНЕМ БОЮ! ВРАГ ОТСТУПАЕТ...',
    log_game_start: '🎬 ВОЛНА ИНИЦИИРОВАНА. УДАЧИ.',
    log_kidney_burst: '🟢 ЯДОВИТЫЙ РАЗРЫВ! ГАЗ РАСТЕКАЕТСЯ ПО ЗЕМЛЕ!',
    log_kidney_hit_player: '🟢 ВАС ЗАДЕЛО ЯДОВИТЫМ ВЗРЫВОМ!',
    log_poison_player: '🤢 ЯД РАЗЪЕДАЕТ КИТЕЛЬ! (-1 ОЗ)',
    log_thrown_hit: '🤮 ВАС ЗАДЕЛО БРОСКОМ!',
    log_no_weapon_yet: '🔪 Только нож — сначала найдите ящик с оружием!',
    log_crate_revolver_nearby: '📦 Где-то неподалёку оставили ящик с наганом...',
    log_crate_shotgun_nearby: '📦 Где-то неподалёку оставили ящик с дробовиком...',
    log_pickup_revolver: '🔫 Наган найден! Экипирован.',
    log_pickup_shotgun: '🔫 Дробовик найден! Экипирован.',
    log_boss_incoming: '⚠️ ЧТО-ТО ОГРОМНОЕ ВОШЛО В ЗОНУ',
    log_boss_defeated: '🏆 СУЩНОСТЬ ПОВЕРЖЕНА. ЗОНА ЧИСТА.',
    wave_type_boss: 'БОСС',
    victory_title: 'ЗОНА ОЧИЩЕНА',
    victory_text: 'Сущность повержена. Возможно, командование наконец ответит по рации.',
    melee_only_label: 'ТОЛЬКО НОЖ — НАЙДИТЕ ЯЩИК С ОРУЖИЕМ'
}
};

function t(key, vars) {
    const dict = LANG[State.lang] || LANG.en;
    let str = dict[key] !== undefined ? dict[key] : (LANG.en[key] !== undefined ? LANG.en[key] : key);
    if (vars) {
        for (const k in vars) str = str.split('{' + k + '}').join(vars[k]);
    }
    return str;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.innerText = t(el.getAttribute('data-i18n'));
    });
    const descEl = document.getElementById('difficulty-desc');
    if (descEl) descEl.innerText = t('diff_desc_' + State.difficulty);
    const logEl = document.getElementById('log-output');
    if (logEl && !State.active && State.isFirstStart) logEl.innerText = t('log_system_ready');
    updateWaveUI();
    updateShotgunUI();
}

function setLanguage(lang) {
    State.lang = lang;
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('selected', b.getAttribute('data-lang') === lang));
    const title = document.getElementById('menu-title');
    if (title) {
        title.classList.add('lang-switching');
        setTimeout(() => title.classList.remove('lang-switching'), 350);
    }
    applyTranslations();
}

const PRECOMPUTED_CHAMBER_ANGLES = Array.from({length: 6}, (_, i) => (i * 60 - 90) * (Math.PI / 180));

const State = {
    active: true,
    isFirstStart: true,
    difficulty: 'normal',
    lang: 'en',
    player: { x: 0, y: 0, size: 12, speed: 1.65, baseSpeed: 1.65, angle: 0, health: 5, maxHealth: 5, viewRadius: 240, baseViewRadius: 240, walkingTimer: 0, vx: 0, vy: 0,
        weaponKick: 0, weaponKickRot: 0, muzzleFlash: 0, pumpTimer: 0, pumpDuration: 1,
        stamina: 100, maxStamina: 100, sprinting: false, canSprint: true,
        meleeCooldown: 0, meleeSwingTimer: 0, staminaInfiniteTimer: 0, staminaRegenDelay: 0,
        hasRevolver: false, hasShotgun: false },
    monsters: [],
    bullets: [],
    enemyBullets: [],
    items: [],
    blocks: [],
    barrels: [],
    poisonBarrels: [],
    poisonPuddles: [],
    crates: [],     
    explosions: [],  
    particles: [],   
    shells: [],      
    fogPatches: [],
    screenShake: { x: 0, y: 0, duration: 0, intensity: 0 }, 
    currentWeapon: 'revolver',
    revolver: { chambers: [true, true, true, true, true, true], currentIdx: 0, visualRotation: 0 },
    shotgun: { hasChamberShell: true, tubeShells: [true, true, false] },
    ammoRevolver: 14,
    ammoShotgun: 6,
    medkits: 1,
    wave: { 
        number: 1, 
        enemiesSpawned: 0, 
        enemiesToSpawn: 0, 
        isTransitioning: false, 
        countdownValue: 5,
        isBossLevel: false
    },
    controls: { w: false, a: false, s: false, d: false, shift: false },
    mouse: { x: 0, y: 0 }
};

function applyScreenShake(duration, intensity) {
    if (intensity > State.screenShake.intensity || State.screenShake.duration <= 0) {
        State.screenShake.duration = duration;
        State.screenShake.intensity = intensity;
    }
}

// Отдача оружия больше не толкает игрока сквозь стены/здания —
// перемещение применяется только если итоговая точка свободна (по осям отдельно).
function applyRecoil(dx, dy) {
    if (!checkWallCollisions(State.player.x + dx, State.player.y, State.player.size)) {
        State.player.x += dx;
    }
    if (!checkWallCollisions(State.player.x, State.player.y + dy, State.player.size)) {
        State.player.y += dy;
    }
}

// ====== ГЕНЕРАЦИЯ МИРА: микрорайон советского брутализма ======
// Карта делится на сетку кварталов (ячеек). В каждой ячейке либо пустота (двор/улица),
// либо одна из "необычных" построек, состоящая из нескольких прямоугольников-коллайдеров,
// помеченных structureType/tier для особого рендера. Сетка гарантирует проезды между
// кварталами — персонаж физически не может оказаться герметично замурован.
const CELL_SIZE = 230;
const STREET_GAP = 76; // ширина "улицы" вокруг каждого здания

function buildStructure(type, x, y, w, h, id) {
    switch (type) {
        case 'stepped': { // Ступенчатая пирамида (а-ля санаторий "Дружба")
            const tiers = 3;
            const out = [];
            const cx = x + w / 2, cy = y + h / 2;
            let curW = w * 0.95, curH = h * 0.95;
            for (let t = 0; t < tiers; t++) {
                const tw = curW * (1 - t * 0.27);
                const th = curH * (1 - t * 0.27);
                out.push({ x: cx - tw / 2, y: cy - th / 2, w: tw, h: th, structureType: 'stepped', id, tier: t });
            }
            return out;
        }
        case 'cross': { // Здание-крест (типа Дома Правды)
            const cx = x + w / 2, cy = y + h / 2;
            const armW = w * 0.34, armH = h * 0.92;
            const armW2 = w * 0.92, armH2 = h * 0.34;
            return [
                { x: cx - armW / 2, y: cy - armH / 2, w: armW, h: armH, structureType: 'cross', id, tier: 0 },
                { x: cx - armW2 / 2, y: cy - armH2 / 2, w: armW2, h: armH2, structureType: 'cross', id, tier: 1 }
            ];
        }
        case 'towers': { // Кластер узких высоток-ребер
            const count = 2 + Math.floor(Math.random() * 2);
            const out = [];
            const gap = 24;
            const towerW = Math.max(34, (w - (count - 1) * gap) / count);
            for (let i = 0; i < count; i++) {
                const tx = x + i * (towerW + gap);
                const th = h * (0.55 + Math.random() * 0.4);
                const ty = y + (h - th) * Math.random();
                out.push({ x: tx, y: ty, w: towerW, h: th, structureType: 'tower', id, tier: i });
            }
            return out;
        }
        case 'zigzag': { // Изломанный жилой корпус
            const segments = 3;
            const out = [];
            const segW = (w / segments) * 1.2;
            const segH = h * 0.46;
            for (let i = 0; i < segments; i++) {
                const sx = x + i * ((w - segW) / (segments - 1));
                const sy = y + (i % 2 === 0 ? 0 : h - segH);
                out.push({ x: sx, y: sy, w: segW, h: segH, structureType: 'zigzag', id, tier: i });
            }
            return out;
        }
        default: { // 'monolith' — типовая бетонная коробка
            const bw = Math.max(70, w * (0.6 + Math.random() * 0.3));
            const bh = Math.max(70, h * (0.6 + Math.random() * 0.3));
            return [{ x: x + (w - bw) / 2, y: y + (h - bh) / 2, w: bw, h: bh, structureType: 'monolith', id, tier: 0 }];
        }
    }
}

function generateMap(width, height) {
    const blocks = [];
    const emptyCells = [];

    const cols = Math.max(3, Math.floor(width / CELL_SIZE));
    const rows = Math.max(2, Math.floor(height / CELL_SIZE));
    const cellW = width / cols;
    const cellH = height / rows;

    const structureTypes = ['monolith', 'monolith', 'stepped', 'cross', 'towers', 'zigzag'];
    let structureId = 0;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cellX = c * cellW;
            const cellY = r * cellH;
            const isBorderCell = (r === 0 || c === 0 || r === rows - 1 || c === cols - 1);
            const skipChance = isBorderCell ? 0.55 : 0.3;

            const margin = STREET_GAP / 2;
            const innerX = cellX + margin;
            const innerY = cellY + margin;
            const innerW = cellW - margin * 2;
            const innerH = cellH - margin * 2;

            if (Math.random() < skipChance || innerW < 60 || innerH < 60) {
                emptyCells.push({ x: cellX, y: cellY, w: cellW, h: cellH });
                continue;
            }

            const type = structureTypes[Math.floor(Math.random() * structureTypes.length)];
            structureId++;
            blocks.push(...buildStructure(type, innerX, innerY, innerW, innerH, structureId));
        }
    }

    State.emptyCells = emptyCells;

    if (blocks.length < 3) {
        return [
            { x: 80,  y: 80,  w: 200, h: 120, structureType: 'monolith', id: 1, tier: 0 },
            { x: 400, y: 100, w: 160, h: 240, structureType: 'monolith', id: 2, tier: 0 },
            { x: 150, y: 350, w: 220, h: 140, structureType: 'monolith', id: 3, tier: 0 },
            { x: 500, y: 380, w: 180, h: 120, structureType: 'monolith', id: 4, tier: 0 }
        ];
    }

    return blocks;
}

function generateFogPatches(width, height, count = 7) {
    const patches = [];
    for (let i = 0; i < count; i++) {
        patches.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 140 + Math.random() * 190,
            angle: Math.random() * Math.PI * 2,
            speed: 0.12 + Math.random() * 0.22,
            wobble: Math.random() * Math.PI * 2,
            opacity: 0.10 + Math.random() * 0.09
        });
    }
    return patches;
}

function teleportPlayerToSafeZone() {
    const radiusCheck = State.player.size + 10;

    // 1) Самый надёжный вариант — центр одной из гарантированно пустых ячеек сетки,
    // ближайшей к центру карты. Это полностью исключает спавн внутри здания.
    if (State.emptyCells && State.emptyCells.length > 0) {
        const cx0 = canvas.width / 2, cy0 = canvas.height / 2;
        const sorted = State.emptyCells.slice().sort((a, b) => {
            const da = Math.hypot((a.x + a.w / 2) - cx0, (a.y + a.h / 2) - cy0);
            const db = Math.hypot((b.x + b.w / 2) - cx0, (b.y + b.h / 2) - cy0);
            return da - db;
        });
        for (const cell of sorted) {
            const cx = cell.x + cell.w / 2;
            const cy = cell.y + cell.h / 2;
            if (!checkWallCollisions(cx, cy, radiusCheck)) {
                State.player.x = cx;
                State.player.y = cy;
                return;
            }
        }
    }

    // 2) Фоллбэк — плотный спиральный поиск вокруг центра карты (на случай,
    // если генератор не оставил пустых ячеек).
    let safeX = canvas.width / 2;
    let safeY = canvas.height / 2;
    let isSafe = false;

    for (let offset = 0; offset < Math.max(canvas.width, canvas.height) && !isSafe; offset += 16) {
        for (let a = 0; a < Math.PI * 2 && !isSafe; a += Math.PI / 8) {
            let testX = canvas.width / 2 + Math.cos(a) * offset;
            let testY = canvas.height / 2 + Math.sin(a) * offset;

            if (testX < 50 || testX > canvas.width - 50 || testY < 50 || testY > canvas.height - 50) continue;
            if (!checkWallCollisions(testX, testY, radiusCheck)) {
                safeX = testX;
                safeY = testY;
                isSafe = true;
            }
        }
    }
    State.player.x = safeX;
    State.player.y = safeY;
}

function generateBarrels(count) {
    const barrels = [];
    let attempts = 0;
    while(barrels.length < count && attempts < 100) {
        const x = 60 + Math.random() * (canvas.width - 120);
        const y = 60 + Math.random() * (canvas.height - 120);
        
        if (Math.hypot(x - State.player.x, y - State.player.y) < 70) { attempts++; continue; }
        
        let insideWall = false;
        for (let b of State.blocks) {
            if (x > b.x - 15 && x < b.x + b.w + 15 && y > b.y - 15 && y < b.y + b.h + 15) {
                insideWall = true; break;
            }
        }
        
        if (!insideWall) barrels.push({ x, y, r: 11, health: 2 });
        attempts++;
    }
    return barrels;
}

// "Зелёные почки" — ядовитые бочки. Ведут себя как обычные бочки при разрушении,
// но вместо повторного взрыва оставляют после себя лужу ядовитого газа/жидкости.
function generateKidneys(count) {
    const kidneys = [];
    let attempts = 0;
    while (kidneys.length < count && attempts < 100) {
        const x = 60 + Math.random() * (canvas.width - 120);
        const y = 60 + Math.random() * (canvas.height - 120);

        if (Math.hypot(x - State.player.x, y - State.player.y) < 90) { attempts++; continue; }

        let insideWall = false;
        for (let b of State.blocks) {
            if (x > b.x - 15 && x < b.x + b.w + 15 && y > b.y - 15 && y < b.y + b.h + 15) {
                insideWall = true; break;
            }
        }

        let overlapping = false;
        for (const barrel of State.barrels) {
            if (Math.hypot(x - barrel.x, y - barrel.y) < barrel.r + 30) { overlapping = true; break; }
        }

        if (!insideWall && !overlapping) kidneys.push({ x, y, r: 11, health: 2 });
        attempts++;
    }
    return kidneys;
}

function generateCrates(count) {
    const crates = [];
    let attempts = 0;
    const padding = 14;
    while(crates.length < count && attempts < 150) {
        const x = 60 + Math.random() * (canvas.width - 120);
        const y = 60 + Math.random() * (canvas.height - 120);
        const w = 40;
        const h = 30;
        
        if (Math.hypot(x - State.player.x, y - State.player.y) < 70) { attempts++; continue; }
        
        let insideWall = false;
        for (let b of State.blocks) {
            if (x + w/2 > b.x - 15 && x - w/2 < b.x + b.w + 15 && y + h/2 > b.y - 15 && y - h/2 < b.y + b.h + 15) {
                insideWall = true; break;
            }
        }
        if (insideWall) { attempts++; continue; }

        // Ящики не должны наслаиваться друг на друга или на бочки — иначе текстуры "слипаются"
        let overlapping = false;
        for (const c of crates) {
            if (x + w/2 + padding > c.x - c.w/2 && x - w/2 - padding < c.x + c.w/2 &&
                y + h/2 + padding > c.y - c.h/2 && y - h/2 - padding < c.y + c.h/2) {
                overlapping = true; break;
            }
        }
        if (!overlapping) {
            for (const barrel of State.barrels) {
                if (Math.hypot(x - barrel.x, y - barrel.y) < barrel.r + Math.max(w, h) / 2 + padding) {
                    overlapping = true; break;
                }
            }
        }

        if (!overlapping) crates.push({ x, y, w, h, health: 2, isOpen: false });
        attempts++;
    }
    return crates;
}

function openCrate(crateIndex) {
    if (crateIndex < 0 || crateIndex >= State.crates.length) return;
    const crate = State.crates[crateIndex];
    if (crate.isOpen) return;
    
    crate.isOpen = true;
    pushLog(t('log_crate_open'));
    
    const lootType = Math.random() < 0.5 ? 'ammo_rev' : 'ammo_sg';
    const lootCount = Math.floor(2 + Math.random() * 4);
    
    for (let i = 0; i < lootCount; i++) {
        let angle = (Math.random() * Math.PI * 2);
        let distance = 15 + Math.random() * 20;
        spawnItem(crate.x + Math.cos(angle) * distance, crate.y + Math.sin(angle) * distance, lootType);
    }
    
    setTimeout(() => {
        const idx = State.crates.indexOf(crate);
        if (idx !== -1) State.crates.splice(idx, 1);
    }, 500);
}

const DifficultyPresets = {
    easy:   { enemyHealthMult: 0.75, enemySpeedMult: 0.85, enemyCountMult: 0.7,  ammoMult: 1.3, staminaMult: 1.2, desc: 'Меньше врагов, больше патронов. Для разведки.' },
    normal: { enemyHealthMult: 1.0,  enemySpeedMult: 1.0,  enemyCountMult: 1.0,  ammoMult: 1.0, staminaMult: 1.0, desc: 'Стандартный полигон. Никаких поблажек.' },
    hard:   { enemyHealthMult: 1.3,  enemySpeedMult: 1.15, enemyCountMult: 1.35, ammoMult: 0.8, staminaMult: 0.85, desc: 'Толпы, скорость и голод по патронам.' }
};

const WaveConfigs = {
    'standard': (waveNum) => ({ count: Math.floor(3 + waveNum * 1.5), enemyType: 'normal', speedMult: 1.0, healthMult: 1.0 }),
    'fast': (waveNum) => ({ count: Math.floor(2 + waveNum * 1.2), enemyType: 'fast', speedMult: 1.3, healthMult: 0.7 }),
    'tanky': (waveNum) => ({ count: Math.floor(1 + waveNum * 0.8), enemyType: 'tanky', speedMult: 0.6, healthMult: 2.0 }),
    'ranged': (waveNum) => ({ count: Math.floor(2 + waveNum * 1.0), enemyType: 'ranged', speedMult: 0.85, healthMult: 0.8 })
};

// Уровни разбиты на ярусы, привязанные к доступному оружию:
// 1-2: только нож, враги медленные (ближний бой);
// 3-6: в ящике неподалёку лежит наган, враги быстрее, с 5-го уровня встречаются стрелки;
// 7-9: открывается дробовик, враги нападают то толпой, то поодиночке, уклоняясь и обходя игрока;
// 10: босс.
function getLevelTier(waveNum) {
    if (waveNum <= 2) return 1;
    if (waveNum <= 6) return 2;
    if (waveNum <= 9) return 3;
    return 4;
}

function generateWaveConfig(waveNum) {
    const tier = getLevelTier(waveNum);
    const diff = DifficultyPresets[State.difficulty] || DifficultyPresets.normal;

    if (tier === 4) {
        // Ярус 4: одинокий босс вместо обычной волны мобов
        return { type: 'boss', enemyType: 'boss', count: 1, speedMult: 1, healthMult: 1 };
    }

    let pool;
    if (tier === 1) {
        pool = ['standard'];
    } else if (tier === 2) {
        pool = waveNum >= 5 ? ['standard', 'fast', 'ranged'] : ['standard', 'fast'];
    } else {
        pool = ['standard', 'fast', 'tanky', 'ranged'];
    }

    const selectedType = pool[Math.floor(Math.random() * pool.length)];
    const config = WaveConfigs[selectedType](waveNum);
    config.type = selectedType;

    if (tier === 1) {
        // Медленные, немногочисленные враги — обучение ближнему бою
        config.speedMult *= 0.55;
        config.count = Math.max(2, Math.floor(2 + waveNum));
    } else if (tier === 3) {
        // Толпы слабых либо одиночный крепкий/быстрый противник, уклоняющийся от игрока
        if (Math.random() < 0.5) {
            config.count += 3;
        } else {
            config.count = 1;
            if (selectedType !== 'tanky') {
                Object.assign(config, WaveConfigs.tanky(waveNum));
                config.type = 'tanky';
            }
        }
    }

    config.count = Math.max(1, Math.round(config.count * diff.enemyCountMult));
    config.speedMult *= diff.enemySpeedMult;
    config.healthMult *= diff.enemyHealthMult;
    return config;
}

function initEngine() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    
    const diff = DifficultyPresets[State.difficulty] || DifficultyPresets.normal;

    State.player.health = 5;
    State.player.maxHealth = 5;
    State.player.baseSpeed = 1.65;
    State.player.speed = 1.65;
    State.player.baseViewRadius = 240;
    State.player.viewRadius = 240;
    State.player.maxStamina = 100;
    State.player.stamina = 100;
    State.player.sprinting = false;
    State.player.canSprint = true;
    State.player.meleeCooldown = 0;
    State.player.meleeSwingTimer = 0;
    State.player.staminaInfiniteTimer = 0;
    State.player.staminaRegenDelay = 0;
    State.player.hasRevolver = false;
    State.player.hasShotgun = false;
    State.monsters = [];
    State.bullets = [];
    State.enemyBullets = [];
    State.items = [];
    State.explosions = [];
    State.particles = [];
    State.shells = [];
    State.poisonBarrels = [];
    State.poisonPuddles = [];
    State.screenShake = { x: 0, y: 0, duration: 0, intensity: 0 };
    
    State.blocks = generateMap(canvas.width, canvas.height);
    teleportPlayerToSafeZone();
    State.fogPatches = generateFogPatches(canvas.width, canvas.height);
    
    State.barrels = generateBarrels(4 + Math.floor(Math.random() * 3)); 
    State.poisonBarrels = generateKidneys(1 + Math.floor(Math.random() * 2));
    State.crates = generateCrates(3 + Math.floor(Math.random() * 2));
    State.poisonPuddles = [];
    
    State.revolver.chambers = [true, true, true, true, false, false];
    State.revolver.currentIdx = 0;
    State.revolver.visualRotation = 0;
    resetCylinderVisualInstant();
    State.shotgun.hasChamberShell = true;
    State.shotgun.tubeShells = [true, true, false];

    State.currentWeapon = 'revolver';
    State.ammoRevolver = Math.round(14 * diff.ammoMult);
    State.ammoShotgun = Math.round(6 * diff.ammoMult);
    State.medkits = 1;

    State.wave.number = 1;
    State.wave.enemiesSpawned = 0;
    State.wave.isTransitioning = false;
    State.wave.isBossLevel = false;

    State.wave.config = generateWaveConfig(1);
    State.wave.enemiesToSpawn = State.wave.config.count;
    
    document.getElementById('death-screen').style.display = 'none';
    document.getElementById('victory-screen').style.display = 'none';
    document.getElementById('countdown-box').style.display = 'none';

    if (State.isFirstStart) {
        State.active = false;
        document.getElementById('start-menu').style.display = 'flex';
        document.getElementById('lang-switcher').style.display = 'flex';
    } else {
        State.active = true;
        document.getElementById('start-menu').style.display = 'none';
        document.getElementById('lang-switcher').style.display = 'none';
    }

    buildMechanicalUI();
    switchWeaponUI();
    updateInventoryUI();
    updateHealthUI();
    updateWaveUI();
    pushLog(State.isFirstStart ? t('log_setup') : t('log_resume'));
}

// Раньше при рестарте игры барабан "откручивался" полным оборотом назад к нулю —
// CSS-transition честно анимировал разницу между старым накопленным углом и 0.
// Теперь сброс происходит мгновенно, без паразитной прокрутки.
function resetCylinderVisualInstant() {
    const cylinderMech = document.getElementById('cylinder-mech');
    if (!cylinderMech) return;
    cylinderMech.style.transition = 'none';
    cylinderMech.style.transform = 'rotate(0deg)';
    void cylinderMech.offsetWidth; // форсированный рефлоу
    cylinderMech.style.transition = '';
}

function buildMechanicalUI() {
    const radius = 45;
    const cylinderMech = document.getElementById('cylinder-mech');

    if (cylinderMech && !cylinderMech.dataset.detailed) {
        cylinderMech.dataset.detailed = '1';
        // Спицы-разделители между каморами (декоративный металл барабана)
        PRECOMPUTED_CHAMBER_ANGLES.forEach((angle) => {
            const spoke = document.createElement('div');
            spoke.className = 'cylinder-spoke';
            spoke.style.transform = `rotate(${angle + Math.PI / 6}rad)`;
            cylinderMech.insertBefore(spoke, cylinderMech.firstChild);
        });
        // Заклёпки на ободе
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rivet = document.createElement('div');
            rivet.className = 'cylinder-rivet';
            rivet.style.left = `${70 + 58 * Math.cos(a) - 2.5}px`;
            rivet.style.top = `${70 + 58 * Math.sin(a) - 2.5}px`;
            cylinderMech.insertBefore(rivet, cylinderMech.firstChild);
        }
    }

    const chambers = document.querySelectorAll('.chamber');
    chambers.forEach((ch) => {
        const idx = parseInt(ch.getAttribute('data-idx'));
        const angle = PRECOMPUTED_CHAMBER_ANGLES[idx];
        ch.style.left = `${70 + radius * Math.cos(angle) - 16}px`;
        ch.style.top = `${70 + radius * Math.sin(angle) - 16}px`;
        ch.onclick = (e) => { e.stopPropagation(); manuallyLoadChamber(idx); };
    });
}

function switchWeapon() {
    if(!State.active) return;
    if (!State.player.hasRevolver && !State.player.hasShotgun) { pushLog(t('log_no_weapon_yet')); return; }

    const wantShotgun = State.currentWeapon === 'revolver';
    if (wantShotgun && !State.player.hasShotgun) { pushLog(t('log_no_weapon_yet')); return; }
    if (!wantShotgun && !State.player.hasRevolver) { pushLog(t('log_no_weapon_yet')); return; }
    State.currentWeapon = wantShotgun ? 'shotgun' : 'revolver';
    
    document.getElementById('inv-card-rev').className = 'inventory-item' + (State.currentWeapon === 'revolver' ? ' active-ammo' : '') + (State.player.hasRevolver ? '' : ' locked');
    document.getElementById('inv-card-sg').className = 'inventory-item' + (State.currentWeapon === 'shotgun' ? ' active-ammo' : '') + (State.player.hasShotgun ? '' : ' locked');
    
    pushLog(t('log_weapon_switch', { weapon: State.currentWeapon === 'revolver' ? t('weapon_revolver') : t('weapon_shotgun') }));
    switchWeaponUI();
}

function switchWeaponUI() {
    const revUI = document.getElementById('ui-revolver');
    const sgUI = document.getElementById('ui-shotgun');
    const noneUI = document.getElementById('ui-melee-only');
    if (!State.player.hasRevolver && !State.player.hasShotgun) {
        revUI.style.display = 'none';
        sgUI.style.display = 'none';
        noneUI.style.display = 'flex';
        return;
    }
    noneUI.style.display = 'none';
    if (State.currentWeapon === 'revolver') {
        revUI.style.display = 'block';
        sgUI.style.display = 'none';
        updateHardwareUI();
    } else {
        revUI.style.display = 'none';
        sgUI.style.display = 'flex';
        updateShotgunUI();
    }
}

function updateHardwareUI() {
    if (State.currentWeapon !== 'revolver') return;
    const chambers = document.querySelectorAll('.chamber');
    const cylinderMech = document.getElementById('cylinder-mech');
    cylinderMech.style.transform = `rotate(${State.revolver.visualRotation}deg)`;
    chambers.forEach((ch) => {
        const idx = parseInt(ch.getAttribute('data-idx'));
        ch.classList.remove('loaded', 'spent');
        const val = State.revolver.chambers[idx];
        if (val === true) {
            ch.classList.add('loaded');
        } else if (val === 'spent') {
            ch.classList.add('spent');
        }
    });
}

function triggerUIShellEject(origin, chamberIdx = 0) {
    let rect;
    let x = 0;
    let y = 0;
    const container = document.getElementById('canvas-container');
    
    if (origin === 'shotgun') {
        const port = document.getElementById('shotgun-chamber');
        if (!port) return;
        rect = port.getBoundingClientRect();
    } else {
        const chamber = document.querySelector(`.chamber[data-idx="${chamberIdx}"]`);
        if (!chamber) return;
        rect = chamber.getBoundingClientRect();
    }
    
    const containerRect = container.getBoundingClientRect();
    x = rect.left - containerRect.left + rect.width / 2;
    y = rect.top - containerRect.top + rect.height / 2;
    
    const casing = document.createElement('div');
    casing.className = 'ejecting-shell-ui' + (origin === 'shotgun' ? ' shotgun-shell' : '');
    casing.style.left = `${x - 4}px`;
    casing.style.top = `${y - 9}px`;
    
    container.appendChild(casing);
    
    setTimeout(() => {
        casing.remove();
    }, 700);

    if (State.active) {
        const angle = State.player.angle;
        if (origin === 'shotgun') {
            State.shells.push({ 
                x: State.player.x, 
                y: State.player.y, 
                vx: Math.cos(angle - Math.PI/2) * (1.5 + Math.random()), 
                vy: Math.sin(angle - Math.PI/2) * (1.5 + Math.random()), 
                life: 240, 
                isShotgun: true 
            });
        } else {
            State.shells.push({ 
                x: State.player.x, 
                y: State.player.y, 
                vx: Math.cos(angle - Math.PI/2 - 0.2) * (1 + Math.random()), 
                vy: Math.sin(angle - Math.PI/2 - 0.2) * (1 + Math.random()), 
                life: 180, 
                isShotgun: false 
            });
        }
    }
}

function updateShotgunUI() {
    if (State.currentWeapon !== 'shotgun') return;
    document.getElementById('shotgun-chamber').className = 'shell-slot' + (State.shotgun.hasChamberShell ? ' loaded' : '');
    for(let i=0; i<3; i++) {
        document.getElementById(`shotgun-tube-${i}`).className = 'shell-slot' + (State.shotgun.tubeShells[i] ? ' loaded' : '');
    }
}

function updateInventoryUI() {
    document.getElementById('inv-ammo-rev').innerText = State.player.hasRevolver ? State.ammoRevolver : '🔒';
    document.getElementById('inv-ammo-sg').innerText = State.player.hasShotgun ? State.ammoShotgun : '🔒';
    document.getElementById('inv-medkits').innerText = State.medkits;
    document.getElementById('inv-card-rev').classList.toggle('locked', !State.player.hasRevolver);
    document.getElementById('inv-card-sg').classList.toggle('locked', !State.player.hasShotgun);
}

function updateHealthUI() {
    const hearts = document.getElementById('health-display');
    hearts.innerHTML = '';
    for (let i = 0; i < State.player.maxHealth; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart' + (i < State.player.health ? '' : ' empty');
        heart.innerText = '🔋';
        hearts.appendChild(heart);
    }
    applyHealthPenalties();
}

// Радиус обзора сужается по мере потери здоровья, а на малом здоровье
// дополнительно проседает скорость и запас стамины (тяжелее бегать/драться раненым).
function applyHealthPenalties() {
    const missingHearts = State.player.maxHealth - State.player.health;
    State.player.viewRadius = Math.max(140, State.player.baseViewRadius - missingHearts * 16);

    const lowHealth = State.player.health <= Math.ceil(State.player.maxHealth * 0.4);
    const penalty = lowHealth ? 0.78 : 1;
    State.player.speed = State.player.baseSpeed * penalty;
    State.player.maxStamina = 100 * penalty;
    if (State.player.stamina > State.player.maxStamina) State.player.stamina = State.player.maxStamina;
}

function updateStaminaUI() {
    const fill = document.getElementById('stamina-bar-fill');
    if (!fill) return;
    const pct = Math.max(0, Math.min(100, (State.player.stamina / State.player.maxStamina) * 100));
    fill.style.width = pct + '%';
    fill.classList.remove('low', 'empty');
    if (pct <= 0) fill.classList.add('empty');
    else if (pct < 30) fill.classList.add('low');
}

function updateWaveUI() {
    if (!State.wave.config) return;
    const alive = State.monsters.length;
    const remainingToSpawn = State.wave.enemiesToSpawn - State.wave.enemiesSpawned;
    const typeLabel = t('wave_type_' + State.wave.config.type);
    document.getElementById('wave-title').innerText = t('wave_title', { n: State.wave.number, type: typeLabel });
    document.getElementById('wave-progress').innerText = State.wave.isTransitioning ? t('wave_cleared') : t('wave_entities', { n: alive + remainingToSpawn });
}

function manuallyLoadChamber(idx) {
    if (!State.active) return;
    if (State.revolver.chambers[idx] === 'spent') {
        State.revolver.chambers[idx] = false;
        pushLog(t('log_shell_ejected_chamber', { idx: idx + 1 }));
        triggerUIShellEject('revolver', idx);
        updateHardwareUI();
        return;
    }
    if (State.revolver.chambers[idx] === true) return;
    if (State.ammoRevolver <= 0) { pushLog(t('log_no_ammo_rev')); return; }
    State.revolver.chambers[idx] = true;
    State.ammoRevolver--;
    pushLog(t('log_chamber_loaded_click', { idx: idx + 1 }));
    updateHardwareUI();
    updateInventoryUI();
}

function loadShotgunShell(target) {
    if (!State.active) return;
    if (State.ammoShotgun <= 0) { pushLog(t('log_no_ammo_sg')); return; }
    
    if (target === 'chamber') {
        if (!State.shotgun.hasChamberShell) {
            State.shotgun.hasChamberShell = true;
            State.ammoShotgun--;
            pushLog(t('log_shell_chamber_direct'));
        }
    } else {
        if (!State.shotgun.tubeShells[target]) {
            State.shotgun.tubeShells[target] = true;
            State.ammoShotgun--;
            pushLog(t('log_shell_tube', { idx: target + 1 }));
        }
    }
    updateShotgunUI();
    updateInventoryUI();
}

function loadEmptyRevolverChambers() {
    if (!State.active) return;
    if (State.ammoRevolver <= 0) { pushLog(t('log_no_ammo_all')); return; }
    
    for (let i = 0; i < 6; i++) {
        if (!State.revolver.chambers[i]) {
            State.revolver.chambers[i] = true;
            State.ammoRevolver--;
            pushLog(t('log_chamber_loaded_reload', { idx: i + 1 }));
            updateHardwareUI();
            updateInventoryUI();
            return;
        }
    }
    pushLog(t('log_all_chambers_loaded'));
}

function reloadWeapon() {
    if (!State.active) return;
    if ((State.currentWeapon === 'revolver' && !State.player.hasRevolver) ||
        (State.currentWeapon === 'shotgun' && !State.player.hasShotgun)) {
        return;
    }

    if (State.currentWeapon === 'revolver') {
        let ejectedAny = false;
        for (let i = 0; i < 6; i++) {
            if (State.revolver.chambers[i] === 'spent') {
                State.revolver.chambers[i] = false;
                triggerUIShellEject('revolver', i);
                ejectedAny = true;
            }
        }
        if (ejectedAny) {
            pushLog(t('log_all_ejected'));
            updateHardwareUI();
            setTimeout(loadEmptyRevolverChambers, 250);
            return;
        }
        
        loadEmptyRevolverChambers();
    } else {
        if (State.ammoShotgun <= 0) { pushLog(t('log_mag_empty')); return; }
        
        if (!State.shotgun.hasChamberShell) {
            State.shotgun.hasChamberShell = true;
            State.ammoShotgun--;
            pushLog(t('log_breech_loaded'));
            updateShotgunUI();
            updateInventoryUI();
            return;
        }
        
        for (let i = 0; i < 3; i++) {
            if (!State.shotgun.tubeShells[i]) {
                State.shotgun.tubeShells[i] = true;
                State.ammoShotgun--;
                pushLog(t('log_tube_loaded_reload', { idx: i + 1 }));
                updateShotgunUI();
                updateInventoryUI();
                return;
            }
        }
        
        pushLog(t('log_shotgun_full'));
    }
}

function explodeBarrel(x, y) {
    const explosionRadius = 115;
    const maxExplosionDamage = 6;
    
    applyScreenShake(26, 9); 
    State.explosions.push({ x, y, maxR: explosionRadius, currentR: 0, speed: 6.5 });
    pushLog(t('log_barrel_explosion'));

    for(let p=0; p<25; p++) {
        let pAngle = Math.random() * Math.PI * 2;
        let pSpeed = 2 + Math.random() * 4;
        State.particles.push({ x, y, vx: Math.cos(pAngle) * pSpeed, vy: Math.sin(pAngle) * pSpeed, life: 25 + Math.random() * 20, color: '#ff6600' });
    }

    for (let i = State.monsters.length - 1; i >= 0; i--) {
        let m = State.monsters[i];
        let dist = Math.hypot(m.x - x, m.y - y);
        if (dist < explosionRadius) {
            let pct = 1 - (dist / explosionRadius);
            m.health -= Math.max(1, Math.ceil(maxExplosionDamage * pct));
            if (m.health <= 0) {
                if (Math.random() < 0.45) spawnItem(m.x, m.y);
                const wasBoss = m.type === 'boss';
                State.monsters.splice(i, 1);
                updateWaveUI();
                if (wasBoss) triggerVictory();
            }
        }
    }

    let playerDist = Math.hypot(State.player.x - x, State.player.y - y);
    if (playerDist < explosionRadius - 5) {
        let pct = 1 - (playerDist / explosionRadius);
        if(pct > 0.2) {
            State.player.health--;
            updateHealthUI();
            if (State.player.health <= 0) {
                State.active = false;
                document.getElementById('death-screen').style.display = 'flex';
            } else {
                pushLog(t('log_explosion_grazed'));
            }
        }
    }

    for (let i = State.barrels.length - 1; i >= 0; i--) {
        let b = State.barrels[i];
        if (Math.hypot(b.x - x, b.y - y) < explosionRadius) {
            State.barrels.splice(i, 1);
            setTimeout(() => { explodeBarrel(b.x, b.y); }, 140);
        }
    }
}

function explodeKidney(x, y) {
    const explosionRadius = 100;
    const maxExplosionDamage = 5;
    const puddleRadius = 85;

    applyScreenShake(22, 8);
    State.explosions.push({ x, y, maxR: explosionRadius, currentR: 0, speed: 6 });
    pushLog(t('log_kidney_burst'));

    for (let p = 0; p < 25; p++) {
        let pAngle = Math.random() * Math.PI * 2;
        let pSpeed = 2 + Math.random() * 4;
        State.particles.push({ x, y, vx: Math.cos(pAngle) * pSpeed, vy: Math.sin(pAngle) * pSpeed, life: 25 + Math.random() * 20, color: '#4caf1f' });
    }

    for (let i = State.monsters.length - 1; i >= 0; i--) {
        let m = State.monsters[i];
        let dist = Math.hypot(m.x - x, m.y - y);
        if (dist < explosionRadius) {
            let pct = 1 - (dist / explosionRadius);
            m.health -= Math.max(1, Math.ceil(maxExplosionDamage * pct));
            if (m.health <= 0) {
                if (Math.random() < 0.45) spawnItem(m.x, m.y);
                const wasBoss = m.type === 'boss';
                State.monsters.splice(i, 1);
                updateWaveUI();
                if (wasBoss) triggerVictory();
            }
        }
    }

    let playerDist = Math.hypot(State.player.x - x, State.player.y - y);
    if (playerDist < explosionRadius - 5) {
        let pct = 1 - (playerDist / explosionRadius);
        if (pct > 0.2) {
            State.player.health--;
            updateHealthUI();
            if (State.player.health <= 0) {
                State.active = false;
                document.getElementById('death-screen').style.display = 'flex';
            } else {
                pushLog(t('log_kidney_hit_player'));
            }
        }
    }

    // Ядовитая лужа остаётся до конца волны и тикает урон по всем, кто в ней стоит
    State.poisonPuddles.push({ x, y, r: puddleRadius });
}

function spawnItem(x, y, type = null) {
    let rand = Math.random();
    if (!type) {
        // Энергетик выпадает с вероятностью 1/3, остальные типы делят оставшиеся 2/3
        // в тех же пропорциях, что и раньше (патроны нагана > дробь > аптечка).
        if (rand < 1/3) type = 'energy';
        else if (rand < 1/3 + 0.30) type = 'ammo_rev';
        else if (rand < 1/3 + 0.30 + 0.23) type = 'ammo_sg';
        else type = 'medkit';
    }
    State.items.push({ x, y, type, life: 450 });
}

// Ящик с оружием, лежащий неподалёку — появляется на 3-м (наган) и 7-м (дробовик)
// уровне и не исчезает, пока игрок его не подберёт. Без него нельзя пройти дальше.
function spawnWeaponCrate(weaponType) {
    const pos = findValidSpawnSpot(90, 160);
    State.items.push({ x: pos.x, y: pos.y, type: 'crate_' + weaponType, life: Infinity });
    pushLog(t(weaponType === 'revolver' ? 'log_crate_revolver_nearby' : 'log_crate_shotgun_nearby'));
}

// Ищет свободную от стен точку на дистанции [minDist, maxDist] от игрока
function findValidSpawnSpot(minDist, maxDist) {
    let attempts = 0;
    while (attempts < 150) {
        const a = Math.random() * Math.PI * 2;
        const d = minDist + Math.random() * (maxDist - minDist);
        const x = State.player.x + Math.cos(a) * d;
        const y = State.player.y + Math.sin(a) * d;
        if (x > 40 && x < canvas.width - 40 && y > 40 && y < canvas.height - 40 && !checkWallCollisions(x, y, 14)) {
            return { x, y };
        }
        attempts++;
    }
    return { x: State.player.x + 60, y: State.player.y };
}

// Финальный босс 10-го уровня: много здоровья, стреляет очередями как рядовые
// стрелки (только чаще и веером), и периодически "подвозит" новые взрывные бочки
// на карту, вокруг которых он же кружит — если бочка взрывается рядом с ним, он
// получает урон наравне с игроком (см. existing explodeBarrel/explodeKidney).
function spawnBoss() {
    const diff = DifficultyPresets[State.difficulty] || DifficultyPresets.normal;
    const spot = findValidSpawnSpot(260, 340);
    const health = Math.round(132 * diff.enemyHealthMult);
    State.monsters.push({
        x: spot.x, y: spot.y, speed: 0.85 * diff.enemySpeedMult, r: 22, health, maxHealth: health, type: 'boss',
        strafeSign: Math.random() < 0.5 ? 1 : -1, wobble: Math.random() * Math.PI * 2,
        alerted: true, avoidDir: 1, avoidTimer: 0, attackCooldown: 0,
        throwCooldown: 60, poisonTimer: 0,
        bossBarrelTimer: 260, bossOrbitTarget: null
    });
}

function triggerVictory() {
    if (!State.active) return;
    State.active = false;
    pushLog(t('log_boss_defeated'));
    document.getElementById('victory-screen').style.display = 'flex';
}

function collectItem(item) {
    if (item.type === 'ammo_rev') { State.ammoRevolver += 6; pushLog(t('log_pickup_ammo_rev')); }
    else if (item.type === 'ammo_sg') { State.ammoShotgun += 3; pushLog(t('log_pickup_ammo_sg')); }
    else if (item.type === 'crate_revolver') {
        State.player.hasRevolver = true;
        State.currentWeapon = 'revolver';
        pushLog(t('log_pickup_revolver'));
        switchWeaponUI();
    } else if (item.type === 'crate_shotgun') {
        State.player.hasShotgun = true;
        State.currentWeapon = 'shotgun';
        pushLog(t('log_pickup_shotgun'));
        switchWeaponUI();
    } else if (item.type === 'medkit') {
        if (State.player.health < State.player.maxHealth) {
            State.player.health = Math.min(State.player.health + 1, State.player.maxHealth);
            pushLog(t('log_pickup_medkit_auto'));
            updateHealthUI();
        } else {
            State.medkits++;
            pushLog(t('log_pickup_medkit_stored'));
        }
    } else if (item.type === 'energy') {
        State.player.staminaInfiniteTimer = 300; // 5 секунд при 60 fps
        State.player.stamina = State.player.maxStamina;
        pushLog(t('log_pickup_energy'));
        updateStaminaUI();
    }
    updateInventoryUI();
}

function useMedkitFromInventory() {
    if (State.medkits > 0 && State.player.health < State.player.maxHealth) {
        State.medkits--;
        State.player.health = Math.min(State.player.health + 1, State.player.maxHealth);
        updateHealthUI(); updateInventoryUI();
        pushLog(t('log_medkit_used'));
    }
}

function pushLog(text) { document.getElementById('log-output').innerHTML = text; }

function checkWallCollisions(x, y, r) {
    if (x - r < 0 || x + r > canvas.width || y - r < 0 || y + r > canvas.height) return true;
    for (let block of State.blocks) {
        if (x + r > block.x && x - r < block.x + block.w && y + r > block.y && y - r < block.y + block.h) return true;
    }
    return false;
}

// Проверка прямой видимости между двумя точками (используется ИИ, чтобы понять,
// заметил ли враг игрока, или тот скрыт за зданием).
function hasLineOfSight(x1, y1, x2, y2) {
    const steps = 14;
    for (let s = 1; s < steps; s++) {
        const t = s / steps;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        for (const b of State.blocks) {
            if (px > b.x && px < b.x + b.w && py > b.y && py < b.y + b.h) return false;
        }
    }
    return true;
}

window.onkeydown = (e) => {
    if (!State.active) return;
    if (e.code === 'KeyW') State.controls.w = true;
    if (e.code === 'KeyS') State.controls.s = true;
    if (e.code === 'KeyA') State.controls.a = true;
    if (e.code === 'KeyD') State.controls.d = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') State.controls.shift = true;
    if (e.code === 'Space') { e.preventDefault(); reloadWeapon(); }
    if (e.code === 'KeyQ') { e.preventDefault(); switchWeapon(); }
    if (e.code === 'KeyE') { e.preventDefault(); useMedkitFromInventory(); }
    if (e.code === 'KeyF') { 
        e.preventDefault(); 
        let nearestCrate = -1;
        let nearestDist = 50;
        for (let i = 0; i < State.crates.length; i++) {
            let dist = Math.hypot(State.crates[i].x - State.player.x, State.crates[i].y - State.player.y);
            if (dist < nearestDist && !State.crates[i].isOpen) {
                nearestDist = dist;
                nearestCrate = i;
            }
        }
        if (nearestCrate !== -1) openCrate(nearestCrate);
    }
};
window.onkeyup = (e) => {
    if (e.code === 'KeyW') State.controls.w = false;
    if (e.code === 'KeyS') State.controls.s = false;
    if (e.code === 'KeyA') State.controls.a = false;
    if (e.code === 'KeyD') State.controls.d = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') State.controls.shift = false;
};
canvas.onmousemove = (e) => {
    const rect = canvas.getBoundingClientRect();
    State.mouse.x = e.clientX - rect.left;
    State.mouse.y = e.clientY - rect.top;
};

function normalizeAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
}

const MELEE_STAMINA_COST = 16;
const MELEE_COOLDOWN_FRAMES = 32;
const MELEE_STAMINA_REGEN_DELAY_FRAMES = 55; // держит паузу перед восстановлением стамины после удара, чтобы её нельзя было спамить
const MELEE_DAMAGE = 1;
const MELEE_RANGE = 48;
const MELEE_ARC = 0.85;
const MELEE_KNOCKBACK = 55;

function performMelee() {
    if (!State.active) return;
    if (State.player.meleeCooldown > 0) return;
    if (State.player.stamina < MELEE_STAMINA_COST) { pushLog(t('log_no_stamina_melee')); return; }

    State.player.stamina -= MELEE_STAMINA_COST;
    State.player.staminaRegenDelay = MELEE_STAMINA_REGEN_DELAY_FRAMES;
    State.player.meleeCooldown = MELEE_COOLDOWN_FRAMES;
    State.player.meleeSwingTimer = 14;
    applyScreenShake(9, 3);
    pushLog(t('log_melee_hit'));

    const angle = Math.atan2(State.mouse.y - State.player.y, State.mouse.x - State.player.x);

    for (let i = State.monsters.length - 1; i >= 0; i--) {
        const m = State.monsters[i];
        const dist = Math.hypot(m.x - State.player.x, m.y - State.player.y);
        if (dist < MELEE_RANGE + m.r) {
            const toMonster = Math.atan2(m.y - State.player.y, m.x - State.player.x);
            if (Math.abs(normalizeAngle(toMonster - angle)) < MELEE_ARC) {
                m.health -= MELEE_DAMAGE;
                const nx = m.x + Math.cos(angle) * MELEE_KNOCKBACK;
                const ny = m.y + Math.sin(angle) * MELEE_KNOCKBACK;
                if (!checkWallCollisions(nx, ny, m.r)) { m.x = nx; m.y = ny; }

                if (m.health <= 0) {
                    if (Math.random() < 0.45) spawnItem(m.x, m.y);
                    State.monsters.splice(i, 1);
                    pushLog(t('log_kill_melee'));
                    updateWaveUI();
                    if (m.type === 'boss') triggerVictory();
                }
            }
        }
    }
}

canvas.oncontextmenu = (e) => e.preventDefault();

canvas.onmousedown = (e) => {
    if (!State.active) return;

    if (e.button === 2) {
        performMelee();
        return;
    }
    if (e.button !== 0) return;
    if ((State.currentWeapon === 'revolver' && !State.player.hasRevolver) ||
        (State.currentWeapon === 'shotgun' && !State.player.hasShotgun)) {
        pushLog(t('log_no_weapon_yet'));
        return;
    }

    const angle = Math.atan2(State.mouse.y - State.player.y, State.mouse.x - State.player.x);

    if (State.currentWeapon === 'revolver') {
        const currentChamber = State.revolver.currentIdx;
        if (State.revolver.chambers[currentChamber] === true) {
            State.revolver.chambers[currentChamber] = 'spent'; 
            pushLog(t('log_shot_fired')); applyScreenShake(8, 2.5);
            
            const revUI = document.getElementById('ui-revolver');
            revUI.classList.add('firing');
            setTimeout(() => revUI.classList.remove('firing'), 120);

            applyRecoil(-Math.cos(angle) * 1.5, -Math.sin(angle) * 1.5);
            State.player.weaponKick = -6;
            State.player.weaponKickRot = -0.06;
            State.player.muzzleFlash = 6;
            
            State.bullets.push({ x: State.player.x + Math.cos(angle) * 12, y: State.player.y + Math.sin(angle) * 12, vx: Math.cos(angle) * 13, vy: Math.sin(angle) * 13, life: 40, isBuckshot: false });
        } else if (State.revolver.chambers[currentChamber] === 'spent') {
            pushLog(t('log_misfire_spent'));
        } else {
            pushLog(t('log_misfire_empty'));
        }
        State.revolver.currentIdx = (State.revolver.currentIdx + 1) % 6;
        State.revolver.visualRotation -= 60;
        updateHardwareUI();
    } else {
        if (State.shotgun.hasChamberShell) {
            State.shotgun.hasChamberShell = false;
            pushLog(t('log_shotgun_boom')); applyScreenShake(18, 5.5);
            
            const sgUI = document.getElementById('ui-shotgun');
            sgUI.classList.add('firing');
            setTimeout(() => sgUI.classList.remove('firing'), 120);

            applyRecoil(-Math.cos(angle) * 6, -Math.sin(angle) * 6);
            State.player.weaponKick = -11;
            State.player.weaponKickRot = -0.13;
            State.player.muzzleFlash = 7;

            for(let i=0; i < 6; i++) {
                const pelletAngle = angle + (Math.random() - 0.5) * 0.32;
                State.bullets.push({ x: State.player.x + Math.cos(pelletAngle) * 14, y: State.player.y + Math.sin(pelletAngle) * 14, vx: Math.cos(pelletAngle) * (11 + Math.random()*3), vy: Math.sin(pelletAngle) * (11 + Math.random()*3), life: 22, isBuckshot: true });
            }

            State.monsters.forEach(m => {
                let dist = Math.hypot(m.x - State.player.x, m.y - State.player.y);
                if (dist < 130) {
                    let diffAngle = Math.abs(Math.atan2(m.y - State.player.y, m.x - State.player.x) - angle);
                    if(diffAngle < 0.45) { m.x += Math.cos(angle) * 27; m.y += Math.sin(angle) * 27; }
                }
            });

            setTimeout(() => {
                if (!State.shotgun.hasChamberShell) {
                    sgUI.classList.add('pumping');
                    State.player.pumpDuration = 40;
                    State.player.pumpTimer = 40;
                    
                    triggerUIShellEject('shotgun');
                    
                    setTimeout(() => {
                        for (let i = 0; i < 3; i++) {
                            if (State.shotgun.tubeShells[i]) {
                                State.shotgun.tubeShells[i] = false; State.shotgun.hasChamberShell = true;
                                pushLog(t('log_bolt_cycled'));
                                break;
                            }
                        }
                        updateShotgunUI();
                        sgUI.classList.remove('pumping');
                    }, 250);
                }
            }, 320);
        } else {
            pushLog(t('log_shotgun_empty'));
        }
        updateShotgunUI();
    }
};

function runLevelTransitionTimer() {
    State.wave.countdownValue--;
    document.getElementById('countdown-number').innerText = State.wave.countdownValue;
    
    if (State.wave.countdownValue <= 0) {
        State.wave.isTransitioning = false;
        document.getElementById('countdown-box').style.display = 'none';
        
        State.wave.number++;
        State.wave.config = generateWaveConfig(State.wave.number);
        State.wave.enemiesToSpawn = State.wave.config.count;
        State.wave.enemiesSpawned = 0;
        State.wave.isBossLevel = State.wave.config.type === 'boss';
        
        State.blocks = generateMap(canvas.width, canvas.height);
        teleportPlayerToSafeZone();
        State.fogPatches = generateFogPatches(canvas.width, canvas.height);
        
        State.barrels = generateBarrels(4 + Math.floor(Math.random() * 3));
        State.poisonBarrels = generateKidneys(1 + Math.floor(Math.random() * 2));
        State.crates = generateCrates(3 + Math.floor(Math.random() * 2));
        State.poisonPuddles = []; // лужи не переносятся на следующий уровень

        if (State.wave.number === 3) spawnWeaponCrate('revolver');
        if (State.wave.number === 7) spawnWeaponCrate('shotgun');
        if (State.wave.isBossLevel) pushLog(t('log_boss_incoming'));

        pushLog(t('log_wave_start', { n: State.wave.number }));
        updateWaveUI();
    } else {
        setTimeout(runLevelTransitionTimer, 1000);
    }
}

function triggerWaveSpawn() {
    if (!State.active || State.wave.isTransitioning) return;

    const weaponRequirementMet = !(State.wave.number >= 3 && !State.player.hasRevolver) &&
                                  !(State.wave.number >= 7 && !State.player.hasShotgun);
    
    if (weaponRequirementMet && State.monsters.length === 0 && State.wave.enemiesSpawned >= State.wave.enemiesToSpawn) {
        State.wave.isTransitioning = true;
        State.wave.countdownValue = 5;
        
        document.getElementById('countdown-number').innerText = State.wave.countdownValue;
        document.getElementById('countdown-box').style.display = 'block';
        
        pushLog(t('log_zone_cleared'));
        updateWaveUI();
        
        setTimeout(runLevelTransitionTimer, 1000);
        return;
    }

    if (State.wave.isBossLevel) {
        if (State.wave.enemiesSpawned < 1) {
            State.wave.enemiesSpawned = 1;
            spawnBoss();
            updateWaveUI();
        }
        return;
    }
    
    if (State.wave.enemiesSpawned < State.wave.enemiesToSpawn) {
        State.wave.enemiesSpawned++;
        const config = State.wave.config;

        let x, y, tries = 0;
        do {
            const edge = Math.random() > 0.5;
            x = edge ? (Math.random() > 0.5 ? 30 : canvas.width - 30) : Math.random() * canvas.width;
            y = !edge ? (Math.random() > 0.5 ? 30 : canvas.height - 30) : Math.random() * canvas.height;
            tries++;
        } while (checkWallCollisions(x, y, 12) && tries < 25);
        
        let speed = (0.6 + Math.random() * 0.4) * config.speedMult;
        let health = Math.max(1, Math.ceil(1 * config.healthMult));
        
        if (config.enemyType === 'fast') { speed *= 1.4; health *= 0.7; }
        if (config.enemyType === 'tanky') { speed *= 0.6; health *= 2.0; }
        if (config.enemyType === 'ranged') { health *= 0.9; }
        health = Math.max(1, Math.round(health));

        State.monsters.push({
            x, y, speed, r: config.enemyType === 'ranged' ? 8 : 9, health, maxHealth: health, type: config.enemyType,
            strafeSign: Math.random() < 0.5 ? 1 : -1,
            wobble: Math.random() * Math.PI * 2,
            alerted: false, avoidDir: 1, avoidTimer: 0, attackCooldown: 0,
            throwCooldown: 40 + Math.floor(Math.random() * 40), poisonTimer: 0
        });
        updateWaveUI();
    }
}
setInterval(triggerWaveSpawn, 1000);

function gameTick() {
    if (State.active) {
        let mx = 0, my = 0;
        const isMoving = State.controls.w || State.controls.a || State.controls.s || State.controls.d;

        // Спринт по Shift: тратит стамину, доступен только пока она не иссякла;
        // после полного исчерпания нужно накопить небольшой запас, прежде чем бежать снова.
        if (State.player.staminaInfiniteTimer > 0) State.player.staminaInfiniteTimer--;
        const infiniteStamina = State.player.staminaInfiniteTimer > 0;
        if (State.player.staminaRegenDelay > 0) State.player.staminaRegenDelay--;

        const wantsSprint = State.controls.shift && isMoving;
        if (infiniteStamina) {
            State.player.sprinting = wantsSprint;
            State.player.canSprint = true;
            State.player.stamina = State.player.maxStamina;
        } else if (wantsSprint && State.player.canSprint && State.player.stamina > 0) {
            State.player.sprinting = true;
            State.player.stamina -= 0.7;
            if (State.player.stamina <= 0) {
                State.player.stamina = 0;
                State.player.canSprint = false;
            }
        } else {
            State.player.sprinting = false;
            if (!wantsSprint && State.player.staminaRegenDelay <= 0) {
                State.player.stamina = Math.min(State.player.maxStamina, State.player.stamina + 0.35);
            }
            if (State.player.stamina > State.player.maxStamina * 0.15) State.player.canSprint = true;
        }
        const speedMult = State.player.sprinting ? 1.12 : 1;

        if (State.controls.w) my = -State.player.speed * speedMult;
        if (State.controls.s) my = State.player.speed * speedMult;
        if (State.controls.a) mx = -State.player.speed * speedMult;
        if (State.controls.d) mx = State.player.speed * speedMult;

        if (mx !== 0 && my !== 0) { mx *= 0.7071; my *= 0.7071; }
        if (mx !== 0 || my !== 0) State.player.walkingTimer += State.player.sprinting ? 0.19 : 0.12;

        if (!checkWallCollisions(State.player.x + mx, State.player.y, State.player.size)) State.player.x += mx;
        if (!checkWallCollisions(State.player.x, State.player.y + my, State.player.size)) State.player.y += my;
        State.player.vx = mx;
        State.player.vy = my;

        updateStaminaUI();

        // Затухание анимаций оружия в руках: отдача, дульная вспышка, помпа дробовика
        State.player.weaponKick *= 0.78;
        State.player.weaponKickRot *= 0.78;
        if (Math.abs(State.player.weaponKick) < 0.05) State.player.weaponKick = 0;
        if (Math.abs(State.player.weaponKickRot) < 0.002) State.player.weaponKickRot = 0;
        if (State.player.muzzleFlash > 0) State.player.muzzleFlash--;
        if (State.player.pumpTimer > 0) State.player.pumpTimer--;
        if (State.player.meleeCooldown > 0) State.player.meleeCooldown--;
        if (State.player.meleeSwingTimer > 0) State.player.meleeSwingTimer--;

        State.player.angle = Math.atan2(State.mouse.y - State.player.y, State.mouse.x - State.player.x);

        if (State.screenShake.duration > 0) {
            State.screenShake.x = (Math.random() - 0.5) * State.screenShake.intensity;
            State.screenShake.y = (Math.random() - 0.5) * State.screenShake.intensity;
            State.screenShake.duration--;
        } else { State.screenShake.x = 0; State.screenShake.y = 0; }

        for(let i=State.particles.length-1; i>=0; i--) {
            let p = State.particles[i]; p.x += p.vx; p.y += p.vy; p.life--;
            if(p.life <= 0) State.particles.splice(i, 1);
        }

        State.fogPatches.forEach(f => {
            f.wobble += 0.012;
            f.x += Math.cos(f.angle) * f.speed + Math.sin(f.wobble) * 0.18;
            f.y += Math.sin(f.angle) * f.speed + Math.cos(f.wobble) * 0.18;
            if (f.x < -f.r) f.x = canvas.width + f.r;
            if (f.x > canvas.width + f.r) f.x = -f.r;
            if (f.y < -f.r) f.y = canvas.height + f.r;
            if (f.y > canvas.height + f.r) f.y = -f.r;
        });
        for(let i=State.shells.length-1; i>=0; i--) {
            let sh = State.shells[i]; sh.x += sh.vx; sh.y += sh.vy; sh.vx *= 0.85; sh.vy *= 0.85; sh.life--;
            if(sh.life <= 0) State.shells.splice(i, 1);
        }

        for (let i = State.bullets.length - 1; i >= 0; i--) {
            let b = State.bullets[i]; b.x += b.vx; b.y += b.vy; b.life--;
            let bulletRemoved = false;

            for (let k = State.barrels.length - 1; k >= 0; k--) {
                let bar = State.barrels[k];
                if (Math.hypot(bar.x - b.x, bar.y - b.y) < bar.r + 2) {
                    bar.health--;
                    if(!b.isBuckshot) { State.bullets.splice(i, 1); bulletRemoved = true; }
                    if (bar.health <= 0) { State.barrels.splice(k, 1); explodeBarrel(bar.x, bar.y); }
                    break;
                }
            }

            if (!bulletRemoved) {
                for (let k = State.poisonBarrels.length - 1; k >= 0; k--) {
                    let bar = State.poisonBarrels[k];
                    if (Math.hypot(bar.x - b.x, bar.y - b.y) < bar.r + 2) {
                        bar.health--;
                        if(!b.isBuckshot) { State.bullets.splice(i, 1); bulletRemoved = true; }
                        if (bar.health <= 0) { State.poisonBarrels.splice(k, 1); explodeKidney(bar.x, bar.y); }
                        break;
                    }
                }
            }

            if (!bulletRemoved) {
                for (let k = State.crates.length - 1; k >= 0; k--) {
                    let cr = State.crates[k];
                    if (!cr.isOpen && b.x + 2 > cr.x - cr.w/2 && b.x - 2 < cr.x + cr.w/2 && 
                        b.y + 2 > cr.y - cr.h/2 && b.y - 2 < cr.y + cr.h/2) {
                        cr.health--;
                        if(!b.isBuckshot) { State.bullets.splice(i, 1); bulletRemoved = true; }
                        if (cr.health <= 0) { openCrate(k); }
                        break;
                    }
                }
            }
            
            if (bulletRemoved) continue;
            if (b.life <= 0 || checkWallCollisions(b.x, b.y, 2)) State.bullets.splice(i, 1);
        }

        // Снаряды серых метателей: летят до стены, до истечения времени жизни или до игрока
        for (let i = State.enemyBullets.length - 1; i >= 0; i--) {
            let b = State.enemyBullets[i];
            b.x += b.vx; b.y += b.vy; b.life--;

            if (Math.hypot(b.x - State.player.x, b.y - State.player.y) < State.player.size + 4) {
                State.enemyBullets.splice(i, 1);
                State.player.health--;
                updateHealthUI();
                applyScreenShake(10, 3.5);
                pushLog(t('log_thrown_hit'));
                if (State.player.health <= 0) {
                    State.active = false;
                    document.getElementById('death-screen').style.display = 'flex';
                }
                continue;
            }

            if (b.life <= 0 || checkWallCollisions(b.x, b.y, 2)) {
                State.enemyBullets.splice(i, 1);
            }
        }

        for (let i = State.explosions.length - 1; i >= 0; i--) {
            let exp = State.explosions[i]; exp.currentR += exp.speed;
            if (exp.currentR >= exp.maxR) State.explosions.splice(i, 1);
        }

        for (let i = State.monsters.length - 1; i >= 0; i--) {
            let m = State.monsters[i];

            if (m.attackCooldown > 0) m.attackCooldown--;
            if (m.throwCooldown > 0) m.throwCooldown--;

            // Разделение: враги отталкиваются друг от друга, чтобы не слипаться в один ком
            let sepX = 0, sepY = 0;
            for (let j = 0; j < State.monsters.length; j++) {
                if (i === j) continue;
                let other = State.monsters[j];
                let d = Math.hypot(m.x - other.x, m.y - other.y);
                let minDist = m.r + other.r + 8;
                if (d > 0 && d < minDist) {
                    sepX += (m.x - other.x) / d * (minDist - d) * 0.15;
                    sepY += (m.y - other.y) / d * (minDist - d) * 0.15;
                }
            }

            const distToPlayer = Math.hypot(State.player.x - m.x, State.player.y - m.y);

            // Пока враг не попал в поле зрения игрока (за пределами радиуса обзора или
            // за стеной), он лишь неспешно патрулирует — рывком атакует только заметив жертву.
            // Серые метатели видят хуже остальных — их эффективный радиус обзора уменьшен.
            const effectiveViewRadius = m.type === 'ranged' ? State.player.viewRadius * 0.6 : State.player.viewRadius;
            const spotted = distToPlayer < effectiveViewRadius && hasLineOfSight(m.x, m.y, State.player.x, State.player.y);
            if (spotted) m.alerted = true;
            const alertSpeedMult = m.alerted ? 1 : 0.4;

            let mAngle;

            if (m.type === 'boss' && m.alerted) {
                // Босс ищет ближайшую взрывную бочку и кружит вокруг неё (рискуя словить
                // урон, если она рванёт), а если бочек не осталось — держит дистанцию от
                // игрока и обстреливает его, как обычный стрелок.
                let nearestBarrel = null, nearestDist = Infinity;
                for (const b of State.barrels) {
                    const d = Math.hypot(b.x - m.x, b.y - m.y);
                    if (d < nearestDist) { nearestDist = d; nearestBarrel = b; }
                }
                if (nearestBarrel) {
                    const toBarrel = Math.atan2(nearestBarrel.y - m.y, nearestBarrel.x - m.x);
                    const orbitDist = 55;
                    if (nearestDist > orbitDist + 20) {
                        mAngle = toBarrel;
                    } else {
                        m.wobble += 0.035;
                        mAngle = toBarrel + Math.PI / 2 * m.strafeSign + Math.sin(m.wobble) * 0.15;
                    }
                } else {
                    const toPlayer = Math.atan2(State.player.y - m.y, State.player.x - m.x);
                    const preferredDist = 240;
                    if (distToPlayer < preferredDist - 25) mAngle = toPlayer + Math.PI;
                    else if (distToPlayer > preferredDist + 40) mAngle = toPlayer;
                    else { m.wobble += 0.025; mAngle = toPlayer + m.strafeSign * (Math.PI / 2) + Math.sin(m.wobble) * 0.2; }
                }
            } else if ((m.type === 'fast' || m.type === 'normal') && m.alerted && distToPlayer < 170 && distToPlayer > 36) {
                // "Быстрые" и "красные" враги кружат и заходят сбоку вместо лобовой атаки.
                // Скорость при этом не меняется — меняется только угол подхода.
                m.wobble += 0.05;
                const toPlayer = Math.atan2(State.player.y - m.y, State.player.x - m.x);
                mAngle = toPlayer + m.strafeSign * (Math.PI / 2.4) + Math.sin(m.wobble) * 0.3;
            } else if (m.type === 'ranged' && m.alerted) {
                // Серый метатель держит дистанцию: подходит издалека, пятится в упор,
                // на комфортной дистанции кружит и закидывает игрока снарядами.
                const toPlayer = Math.atan2(State.player.y - m.y, State.player.x - m.x);
                const preferredDist = 210;
                if (distToPlayer < preferredDist - 25) {
                    mAngle = toPlayer + Math.PI;
                } else if (distToPlayer > preferredDist + 40) {
                    mAngle = toPlayer;
                } else {
                    m.wobble += 0.03;
                    mAngle = toPlayer + m.strafeSign * (Math.PI / 2) + Math.sin(m.wobble) * 0.2;
                }
            } else if (m.alerted) {
                // Остальные ведут прицельную погоню с упреждением по скорости игрока
                const leadX = State.player.x + (State.player.vx || 0) * 7;
                const leadY = State.player.y + (State.player.vy || 0) * 7;
                mAngle = Math.atan2(leadY - m.y, leadX - m.x);
            } else {
                // Не заметил игрока — просто бредёт в его сторону медленно (патруль)
                mAngle = Math.atan2(State.player.y - m.y, State.player.x - m.x);
            }

            const effSpeed = m.speed * alertSpeedMult;
            let newX = m.x + Math.cos(mAngle) * effSpeed + sepX;
            let newY = m.y + Math.sin(mAngle) * effSpeed + sepY;

            if (!checkWallCollisions(newX, newY, m.r)) {
                m.x = newX;
                m.y = newY;
                m.avoidTimer = 0;
            } else {
                // Обход здания: направление огибания выбирается один раз и держится
                // несколько кадров подряд, чтобы враг плавно обтекал угол, а не дрожал на месте.
                // Если узкий угол не помогает, пробуем всё более широкие углы обхода —
                // это не даёт врагам залипать в углах и вмятинах стен.
                if (m.avoidTimer <= 0) {
                    m.avoidDir = Math.random() < 0.5 ? 1 : -1;
                    m.avoidTimer = 45;
                }
                m.avoidTimer--;

                const avoidOffsets = [Math.PI / 3.2, Math.PI / 1.8, Math.PI / 1.15, Math.PI * 0.95];
                let moved = false;
                for (const off of avoidOffsets) {
                    for (const dir of [m.avoidDir, -m.avoidDir]) {
                        const sideAngle = mAngle + dir * off;
                        const sideX = m.x + Math.cos(sideAngle) * effSpeed;
                        const sideY = m.y + Math.sin(sideAngle) * effSpeed;
                        if (!checkWallCollisions(sideX, sideY, m.r)) {
                            m.x = sideX;
                            m.y = sideY;
                            if (dir !== m.avoidDir) m.avoidDir = dir;
                            moved = true;
                            break;
                        }
                    }
                    if (moved) break;
                }

                if (!moved) {
                    // Последний шанс — попятиться прямо от стены, чтобы не застрять намертво
                    const backAngle = mAngle + Math.PI;
                    const backX = m.x + Math.cos(backAngle) * effSpeed;
                    const backY = m.y + Math.sin(backAngle) * effSpeed;
                    if (!checkWallCollisions(backX, backY, m.r)) { m.x = backX; m.y = backY; }
                    m.avoidTimer = 0;
                }
            }

            // Серый метатель бросает снаряд, если видит игрока и остыл после броска.
            // Скорость снаряда — средняя: не мгновенная пуля, но и не медленная вялая дуга.
            // Точность ослаблена случайным разбросом угла и уменьшенной дистанцией броска.
            if (m.type === 'ranged' && m.alerted && m.throwCooldown <= 0 && distToPlayer < 260 && hasLineOfSight(m.x, m.y, State.player.x, State.player.y)) {
                m.throwCooldown = 95;
                const aimError = (Math.random() - 0.5) * 0.5;
                const throwAngle = Math.atan2(State.player.y - m.y, State.player.x - m.x) + aimError;
                const throwSpeed = 5.2;
                State.enemyBullets.push({
                    x: m.x + Math.cos(throwAngle) * (m.r + 4),
                    y: m.y + Math.sin(throwAngle) * (m.r + 4),
                    vx: Math.cos(throwAngle) * throwSpeed,
                    vy: Math.sin(throwAngle) * throwSpeed,
                    life: 90
                });
            }

            // Босс: веерная очередь снарядов (наподобие атак-пуль Undertale) + периодическая
            // "подвозка" новых взрывных бочек на карту, чтобы бой не остывал без источника урона по нему.
            if (m.type === 'boss' && m.alerted) {
                if (m.throwCooldown <= 0 && hasLineOfSight(m.x, m.y, State.player.x, State.player.y)) {
                    m.throwCooldown = 110;
                    const baseAngle = Math.atan2(State.player.y - m.y, State.player.x - m.x);
                    const spread = [-0.26, 0, 0.26];
                    for (const off of spread) {
                        const a = baseAngle + off;
                        State.enemyBullets.push({
                            x: m.x + Math.cos(a) * (m.r + 4), y: m.y + Math.sin(a) * (m.r + 4),
                            vx: Math.cos(a) * 3.08, vy: Math.sin(a) * 3.08, life: 100
                        });
                    }
                }
                if (m.bossBarrelTimer === undefined) m.bossBarrelTimer = 260;
                m.bossBarrelTimer--;
                if (m.bossBarrelTimer <= 0 && State.barrels.length < 5) {
                    m.bossBarrelTimer = 320;
                    const spot = findValidSpawnSpot(80, 260);
                    State.barrels.push({ x: spot.x, y: spot.y, r: 11, health: 2 });
                }
            }

            for (let j = State.bullets.length - 1; j >= 0; j--) {
                let b = State.bullets[j];
                if (Math.hypot(m.x - b.x, m.y - b.y) < m.r + 5) {
                    m.health--;
                    if (!b.isBuckshot) State.bullets.splice(j, 1);
                    if (m.health <= 0) {
                        if (Math.random() < 0.45) spawnItem(m.x, m.y);
                        const wasBoss = m.type === 'boss';
                        State.monsters.splice(i, 1); pushLog(t('log_kill_generic')); updateWaveUI();
                        if (wasBoss) triggerVictory();
                    }
                    break;
                }
            }

            if (State.monsters[i] && m.attackCooldown <= 0 && Math.hypot(m.x - State.player.x, m.y - State.player.y) < State.player.size + m.r) {
                State.player.health--;

                // Враг больше не исчезает после удара — отходит на небольшое расстояние
                // и получает паузу перед следующей атакой, чтобы не бить каждый кадр в упор.
                m.attackCooldown = 55;
                const awayAngle = Math.atan2(m.y - State.player.y, m.x - State.player.x);
                const retreatDist = 40 + Math.random() * 20;
                const retreatX = m.x + Math.cos(awayAngle) * retreatDist;
                const retreatY = m.y + Math.sin(awayAngle) * retreatDist;
                if (!checkWallCollisions(retreatX, m.y, m.r)) m.x = retreatX;
                if (!checkWallCollisions(m.x, retreatY, m.r)) m.y = retreatY;

                updateHealthUI(); applyScreenShake(12, 4.5);
                if (State.player.health <= 0) {
                    State.active = false; document.getElementById('death-screen').style.display = 'flex';
                } else { pushLog(t('log_player_hit_melee')); }
            }
        }
        
        for (let i = State.items.length - 1; i >= 0; i--) {
            let item = State.items[i]; item.life--;
            if (item.life <= 0) { State.items.splice(i, 1); continue; }
            if (Math.hypot(item.x - State.player.x, item.y - State.player.y) < State.player.size + 15) {
                collectItem(item); State.items.splice(i, 1);
            }
        }

        // Ядовитые лужи от "зелёных почек": урон каждые 2 секунды (120 кадров) всем,
        // кто стоит внутри, будь то игрок или враг.
        if (State.poisonPuddles.length > 0) {
            let playerInPuddle = State.poisonPuddles.some(p => Math.hypot(p.x - State.player.x, p.y - State.player.y) < p.r);
            if (playerInPuddle) {
                State.player.poisonTimer = (State.player.poisonTimer || 0) + 1;
                if (State.player.poisonTimer >= 120) {
                    State.player.poisonTimer = 0;
                    State.player.health--;
                    updateHealthUI();
                    pushLog(t('log_poison_player'));
                    if (State.player.health <= 0) {
                        State.active = false;
                        document.getElementById('death-screen').style.display = 'flex';
                    }
                }
            } else {
                State.player.poisonTimer = 0;
            }

            for (let i = State.monsters.length - 1; i >= 0; i--) {
                let m = State.monsters[i];
                let inPuddle = State.poisonPuddles.some(p => Math.hypot(p.x - m.x, p.y - m.y) < p.r);
                if (inPuddle) {
                    m.poisonTimer = (m.poisonTimer || 0) + 1;
                    if (m.poisonTimer >= 120) {
                        m.poisonTimer = 0;
                        m.health--;
                        if (m.health <= 0) {
                            if (Math.random() < 0.45) spawnItem(m.x, m.y);
                            const wasBoss = m.type === 'boss';
                            State.monsters.splice(i, 1);
                            updateWaveUI();
                            if (wasBoss) triggerVictory();
                        }
                    }
                } else {
                    m.poisonTimer = 0;
                }
            }
        }
    }
    renderFrame();
    requestAnimationFrame(gameTick);
}

function renderFrame() {
    ctx.save();
    ctx.translate(State.screenShake.x, State.screenShake.y);

    ctx.fillStyle = '#040507'; ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.lineWidth = 2;
    State.blocks.forEach(b => {
        let baseColor = '#171923';
        let strokeColor = '#222736';

        if (b.structureType === 'stepped') {
            const shade = 23 + b.tier * 7;
            baseColor = `rgb(${shade},${shade + 1},${shade + 9})`;
            strokeColor = '#2a3142';
        } else if (b.structureType === 'cross') {
            baseColor = '#181b27';
            strokeColor = '#2a3142';
        } else if (b.structureType === 'tower') {
            baseColor = '#14161e';
            strokeColor = '#2e3650';
        } else if (b.structureType === 'zigzag') {
            baseColor = (b.tier % 2 === 0) ? '#171923' : '#1c1f2c';
            strokeColor = '#262d40';
        }

        ctx.fillStyle = baseColor; ctx.strokeStyle = strokeColor;
        ctx.fillRect(b.x, b.y, b.w, b.h); ctx.strokeRect(b.x, b.y, b.w, b.h);

        // Вертикальные бетонные рёбра на узких высотках (фирменный бруталистский приём)
        if (b.structureType === 'tower') {
            ctx.fillStyle = 'rgba(0,0,0,0.32)';
            for (let rx = b.x + 7; rx < b.x + b.w - 4; rx += 13) ctx.fillRect(rx, b.y, 3, b.h);
        }

        ctx.fillStyle = '#050608';
        for(let wx = b.x + 18; wx < b.x + b.w - 18; wx += 28) {
            for(let wy = b.y + 16; wy < b.y + b.h - 16; wy += 36) ctx.fillRect(wx, wy, 10, 16);
        }
    });

    // Дрейфующий радиоактивный туман — атмосферная дымка над городом
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    State.fogPatches.forEach(f => {
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(150,160,178,${f.opacity})`);
        grad.addColorStop(1, 'rgba(150,160,178,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    State.shells.forEach(sh => {
        if (Math.hypot(sh.x - State.player.x, sh.y - State.player.y) < State.player.viewRadius) {
            ctx.fillStyle = sh.isShotgun ? '#aa1111' : '#b3820f';
            ctx.fillRect(sh.x, sh.y, sh.isShotgun ? 4 : 3, sh.isShotgun ? 2 : 1.5);
        }
    });

    // Ядовитые лужи рисуются под всем остальным, чтобы бочки/враги/игрок были поверх
    State.poisonPuddles.forEach(p => {
        if (Math.hypot(p.x - State.player.x, p.y - State.player.y) < State.player.viewRadius + p.r) {
            let grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
            grad.addColorStop(0, 'rgba(60, 220, 40, 0.32)');
            grad.addColorStop(0.7, 'rgba(40, 160, 30, 0.22)');
            grad.addColorStop(1, 'rgba(20, 90, 15, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
    });

    State.barrels.forEach(b => {
        if (Math.hypot(b.x - State.player.x, b.y - State.player.y) < State.player.viewRadius) {
            ctx.fillStyle = '#bb1111'; ctx.strokeStyle = '#ff3333'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
    });

    State.poisonBarrels.forEach(b => {
        if (Math.hypot(b.x - State.player.x, b.y - State.player.y) < State.player.viewRadius) {
            ctx.fillStyle = '#1f9e2c'; ctx.strokeStyle = '#7dff5e'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
    });

    State.crates.forEach(c => {
        if (Math.hypot(c.x - State.player.x, c.y - State.player.y) < State.player.viewRadius) {
            ctx.fillStyle = c.isOpen ? '#229922' : '#33cc33';
            ctx.strokeStyle = '#00aa00';
            ctx.lineWidth = 2;
            ctx.fillRect(c.x - c.w/2, c.y - c.h/2, c.w, c.h);
            ctx.strokeRect(c.x - c.w/2, c.y - c.h/2, c.w, c.h);
            if (!c.isOpen) {
                ctx.fillStyle = '#ffff00';
                ctx.font = 'bold 10px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('F', c.x, c.y);
            }
        }
    });

    State.monsters.forEach(m => {
        if (Math.hypot(m.x - State.player.x, m.y - State.player.y) < State.player.viewRadius) {
            const isBoss = m.type === 'boss';
            ctx.fillStyle = isBoss ? '#1a0505' : (m.type === 'fast' ? '#ff7700' : (m.type === 'tanky' ? '#250303' : (m.type === 'ranged' ? '#565b66' : '#3d0e0e')));
            ctx.strokeStyle = isBoss ? '#ff2222' : (m.type === 'fast' ? '#ffaa33' : (m.type === 'tanky' ? '#ff1111' : (m.type === 'ranged' ? '#c7ccd6' : '#ff3333')));
            ctx.lineWidth = isBoss ? 4 : 2;
            const mRadius = isBoss ? 22 : (m.type === 'tanky' ? 12 : (m.type === 'fast' ? 7 : (m.type === 'ranged' ? 8 : 9)));
            ctx.beginPath(); ctx.arc(m.x, m.y, mRadius, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();
            if (isBoss) {
                ctx.strokeStyle = 'rgba(255,50,50,0.4)'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(m.x, m.y, mRadius + 7 + Math.sin(Date.now() / 180) * 2, 0, Math.PI * 2); ctx.stroke();
            }

            // Полоска здоровья над каждым врагом
            const barW = isBoss ? 70 : 26, barH = isBoss ? 7 : 4;
            const barX = m.x - barW / 2, barY = m.y - mRadius - (isBoss ? 18 : 11);
            const hpPct = Math.max(0, Math.min(1, m.health / (m.maxHealth || m.health || 1)));
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            ctx.fillRect(barX, barY, barW, barH);
            ctx.fillStyle = hpPct > 0.5 ? '#5fce4a' : (hpPct > 0.25 ? '#e8c93a' : '#e5433a');
            ctx.fillRect(barX, barY, barW * hpPct, barH);
            ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1;
            ctx.strokeRect(barX, barY, barW, barH);
        }
    });

    State.enemyBullets.forEach(b => {
        ctx.fillStyle = '#8fe36b';
        ctx.beginPath(); ctx.arc(b.x, b.y, 3, 0, Math.PI * 2); ctx.fill();
    });
    
    State.items.forEach(item => {
        if (Math.hypot(item.x - State.player.x, item.y - State.player.y) < State.player.viewRadius) {
            if (item.type === 'crate_revolver' || item.type === 'crate_shotgun') {
                const pulse = 0.5 + Math.sin(Date.now() / 220) * 0.5;
                ctx.save();
                ctx.fillStyle = 'rgba(255, 190, 34, ' + (0.15 + pulse * 0.15) + ')';
                ctx.beginPath(); ctx.arc(item.x, item.y, 22, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#4a3c22';
                ctx.strokeStyle = '#ffbe22'; ctx.lineWidth = 2;
                ctx.fillRect(item.x - 12, item.y - 9, 24, 18);
                ctx.strokeRect(item.x - 12, item.y - 9, 24, 18);
                ctx.fillStyle = '#ffbe22'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
                ctx.fillText(item.type === 'crate_revolver' ? '🔫' : '💥', item.x, item.y + 4);
                ctx.restore();
                return;
            }
            ctx.fillStyle = item.type === 'ammo_rev' ? '#ffbe22' : (item.type === 'ammo_sg' ? '#ff3333' : (item.type === 'energy' ? '#00e5ff' : '#388e3c'));
            ctx.beginPath(); ctx.arc(item.x, item.y, 5, 0, Math.PI * 2); ctx.fill();
            if (item.type === 'energy') {
                ctx.strokeStyle = '#aef9ff'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.arc(item.x, item.y, 8, 0, Math.PI * 2); ctx.stroke();
            }
        }
    });

    State.bullets.forEach(b => {
        ctx.fillStyle = b.isBuckshot ? '#ff5555' : '#ffbe22';
        ctx.beginPath(); ctx.arc(b.x, b.y, b.isBuckshot ? 1.5 : 2.5, 0, Math.PI * 2); ctx.fill();
    });

    State.particles.forEach(p => { ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, 2, 2); });

    State.explosions.forEach(exp => {
        let alpha = 1 - (exp.currentR / exp.maxR);
        let grad = ctx.createRadialGradient(exp.x, exp.y, exp.currentR * 0.2, exp.x, exp.y, exp.currentR);
        grad.addColorStop(0, `rgba(255, 200, 50, ${alpha})`);
        grad.addColorStop(0.5, `rgba(230, 40, 0, ${alpha * 0.7})`);
        grad.addColorStop(1, `rgba(0, 0, 0, 0)`);
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(exp.x, exp.y, exp.currentR, 0, Math.PI * 2); ctx.fill();
    });

    ctx.save(); ctx.translate(State.player.x, State.player.y);
    let bobbing = (State.controls.w || State.controls.a || State.controls.s || State.controls.d) ? Math.sin(State.player.walkingTimer) * 0.04 : 0;
    ctx.rotate(State.player.angle + bobbing);

    let lightGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, State.player.viewRadius);
    lightGrad.addColorStop(0, 'rgba(235, 240, 255, 0.35)');
    lightGrad.addColorStop(0.3, 'rgba(235, 240, 255, 0.14)');
    lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = lightGrad; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, State.player.viewRadius, -0.42, 0.42); ctx.lineTo(0, 0); ctx.fill();

    ctx.fillStyle = '#4c587a'; ctx.beginPath(); ctx.arc(0, 0, State.player.size, 0, Math.PI * 2); ctx.fill();

    // Группа оружия: отдельный поворот/сдвиг под отдачу, не двигающий тело игрока
    ctx.save();
    ctx.rotate(State.player.weaponKickRot);
    ctx.translate(State.player.weaponKick, 0);

    const isUnarmed = !State.player.hasRevolver && !State.player.hasShotgun;

    if (isUnarmed) {
        // нож — рукоять
        ctx.fillStyle = '#241b14'; ctx.fillRect(1, -2.2, 9, 4.4);
        // гарда
        ctx.fillStyle = '#3a3f4d'; ctx.fillRect(9, -3.4, 2, 6.8);
        // клинок
        ctx.fillStyle = '#c7d0dc';
        ctx.beginPath();
        ctx.moveTo(11, -1.8);
        ctx.lineTo(24, -0.6);
        ctx.lineTo(24, 0.6);
        ctx.lineTo(11, 1.8);
        ctx.closePath();
        ctx.fill();
        // блик на клинке
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(12, -0.6); ctx.lineTo(22.5, -0.15); ctx.stroke();
    } else if (State.currentWeapon === 'revolver') {
        // рукоять
        ctx.fillStyle = '#241b14'; ctx.fillRect(1, 1.5, 5, 7);
        // рамка/барабан
        ctx.fillStyle = '#2b3142'; ctx.beginPath(); ctx.arc(9, 0, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#454f68'; ctx.lineWidth = 1; ctx.stroke();
        // курок
        ctx.fillStyle = '#1a1e29'; ctx.fillRect(4, -5.5, 3, 3);
        // ствол
        ctx.fillStyle = '#1c202e'; ctx.fillRect(9, -1.6, 15, 3.2);
        // мушка
        ctx.fillStyle = '#0d0f15'; ctx.fillRect(23, -1, 2, 2);
    } else {
        // приклад
        ctx.fillStyle = '#241b14'; ctx.fillRect(-1, -2.2, 6, 4.4);
        // ствольная коробка
        ctx.fillStyle = '#23262f'; ctx.fillRect(5, -3.6, 8, 7.2);
        // ствол
        ctx.fillStyle = '#15171f'; ctx.fillRect(13, -2.2, 18, 4.4);
        // цевьё (скользит при перезарядке-помпе)
        let pumpOffset = 0;
        if (State.player.pumpTimer > 0) {
            const progress = State.player.pumpTimer / State.player.pumpDuration;
            pumpOffset = Math.sin(progress * Math.PI) * -7;
        }
        ctx.fillStyle = '#1c1410'; ctx.fillRect(15 + pumpOffset, -3.1, 7, 6.2);
        // мушка
        ctx.fillStyle = '#0d0f15'; ctx.fillRect(30, -1, 2, 2);
    }

    // Дульная вспышка
    if (!isUnarmed && State.player.muzzleFlash > 0) {
        const mx = State.currentWeapon === 'revolver' ? 25 : 32;
        const flashAlpha = State.player.muzzleFlash / 7;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const flashGrad = ctx.createRadialGradient(mx, 0, 0, mx, 0, 11);
        flashGrad.addColorStop(0, `rgba(255,245,200,${flashAlpha})`);
        flashGrad.addColorStop(1, 'rgba(255,140,30,0)');
        ctx.fillStyle = flashGrad;
        ctx.beginPath(); ctx.arc(mx, 0, 11, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = `rgba(255,255,225,${flashAlpha})`;
        for (let s = 0; s < 4; s++) {
            const sa = (s / 4) * Math.PI * 2 + State.player.muzzleFlash;
            ctx.beginPath();
            ctx.moveTo(mx, 0);
            ctx.lineTo(mx + Math.cos(sa) * 9, Math.sin(sa) * 9);
            ctx.lineTo(mx + Math.cos(sa + 0.3) * 3, Math.sin(sa + 0.3) * 3);
            ctx.closePath(); ctx.fill();
        }
        ctx.restore();
    }

    ctx.restore(); // конец группы оружия

    if (State.player.meleeSwingTimer > 0) {
        const t = State.player.meleeSwingTimer / 14;
        ctx.save();
        ctx.globalAlpha = t * 0.8;
        ctx.strokeStyle = '#dfe4f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, MELEE_RANGE * (1 - t * 0.3), -MELEE_ARC, MELEE_ARC);
        ctx.stroke();
        ctx.restore();
    }

    ctx.restore();

    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    let fog = ctx.createRadialGradient(State.player.x, State.player.y, 40, State.player.x, State.player.y, State.player.viewRadius + 10);
    fog.addColorStop(0, 'rgba(255,255,255,1)'); fog.addColorStop(0.65, 'rgba(90,100,120,1)'); fog.addColorStop(1, 'rgba(10,12,16,1)');
    ctx.fillStyle = fog; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    ctx.restore(); 
}

document.getElementById('retry-btn').onclick = initEngine;
document.getElementById('menu-btn').onclick = () => {
    document.getElementById('death-screen').style.display = 'none';
    State.isFirstStart = true;
    initEngine();
};
document.getElementById('retry-btn-2').onclick = initEngine;
document.getElementById('menu-btn-2').onclick = () => {
    document.getElementById('victory-screen').style.display = 'none';
    State.isFirstStart = true;
    initEngine();
};
document.getElementById('start-game-btn').onclick = () => {
    document.getElementById('start-menu').style.display = 'none';
    document.getElementById('lang-switcher').style.display = 'none';
    State.active = true;
    State.isFirstStart = false;
    pushLog(t('log_game_start'));
};

document.querySelectorAll('.difficulty-btn').forEach(btn => {
    btn.onclick = () => {
        State.difficulty = btn.getAttribute('data-difficulty');
        document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        document.getElementById('difficulty-desc').innerText = t('diff_desc_' + State.difficulty);
        if (State.isFirstStart) initEngine();
    };
});

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.onclick = () => setLanguage(btn.getAttribute('data-lang'));
});

window.onresize = () => {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
};

initEngine();
setLanguage(State.lang);
gameTick();

// ====== Случайный сбой синхронизации ЭЛТ ======
// Небольшой "роллинг"-срыв кадра с горизонтальными разрывами строки, как при
// потере горизонтальной синхронизации старого монитора. Срабатывает редко и кратко.
function triggerSyncGlitch() {
    document.body.classList.add('sync-glitch-active');

    const overlay = document.querySelector('.vhs-overlay');
    const tears = [];
    const tearCount = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < tearCount; i++) {
        const tear = document.createElement('div');
        tear.className = 'vhs-tear';
        tear.style.top = (Math.random() * 100) + '%';
        tear.style.height = (2 + Math.random() * 6) + 'px';
        tear.style.transform = `translateX(${(Math.random() - 0.5) * 50}px)`;
        overlay.appendChild(tear);
        tears.push(tear);
    }

    setTimeout(() => {
        document.body.classList.remove('sync-glitch-active');
        tears.forEach(t => t.remove());
    }, 300);

    scheduleNextSyncGlitch();
}
function scheduleNextSyncGlitch() {
    setTimeout(triggerSyncGlitch, 7000 + Math.random() * 9000);
}
scheduleNextSyncGlitch();