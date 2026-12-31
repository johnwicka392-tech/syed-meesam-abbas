(() => {
  const find = id => document.getElementById(id);
  const menu = document.querySelector('.languages');
  document.addEventListener('click', event => { if (!menu.contains(event.target)) menu.open = false; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  if (!window.Intl || !Intl.DateTimeFormat) return;
  const lang = document.documentElement.lang;
  const clock = zone => new Intl.DateTimeFormat(lang, {
    weekday:'short', hour:'2-digit', minute:'2-digit', timeZone:zone
  });
  const here = clock('Asia/Karachi'), local = clock();
  let selected;
  function tick() {
    const now = new Date();
    find('lahore').textContent = find('pk-time').textContent = here.format(now);
    find('local').textContent = local.format(now);
    find('local-zone').hidden = false;
    find('client-time').textContent = selected ? selected.format(now) : '';
  }
  tick();
  setInterval(tick,15000);
  if (!Intl.DisplayNames) return;

  // IANA zone.tab by ISO country code. Never infer a visitor's country from their IP.
  const zones = {
  "AD": [
    "Europe/Andorra"
  ],
  "AE": [
    "Asia/Dubai"
  ],
  "AF": [
    "Asia/Kabul"
  ],
  "AG": [
    "America/Antigua"
  ],
  "AL": [
    "Europe/Tirane"
  ],
  "AM": [
    "Asia/Yerevan"
  ],
  "AO": [
    "Africa/Luanda"
  ],
  "AR": [
    "America/Argentina/Buenos_Aires",
    "America/Argentina/Cordoba",
    "America/Argentina/Salta",
    "America/Argentina/Jujuy",
    "America/Argentina/Tucuman",
    "America/Argentina/Catamarca",
    "America/Argentina/La_Rioja",
    "America/Argentina/San_Juan",
    "America/Argentina/Mendoza",
    "America/Argentina/San_Luis",
    "America/Argentina/Rio_Gallegos",
    "America/Argentina/Ushuaia"
  ],
  "AT": [
    "Europe/Vienna"
  ],
  "AU": [
    "Australia/Lord_Howe",
    "Antarctica/Macquarie",
    "Australia/Hobart",
    "Australia/Melbourne",
    "Australia/Sydney",
    "Australia/Broken_Hill",
    "Australia/Brisbane",
    "Australia/Lindeman",
    "Australia/Adelaide",
    "Australia/Darwin",
    "Australia/Perth",
    "Australia/Eucla"
  ],
  "AZ": [
    "Asia/Baku"
  ],
  "BA": [
    "Europe/Sarajevo"
  ],
  "BB": [
    "America/Barbados"
  ],
  "BD": [
    "Asia/Dhaka"
  ],
  "BE": [
    "Europe/Brussels"
  ],
  "BF": [
    "Africa/Ouagadougou"
  ],
  "BG": [
    "Europe/Sofia"
  ],
  "BH": [
    "Asia/Bahrain"
  ],
  "BI": [
    "Africa/Bujumbura"
  ],
  "BJ": [
    "Africa/Porto-Novo"
  ],
  "BN": [
    "Asia/Brunei"
  ],
  "BO": [
    "America/La_Paz"
  ],
  "BR": [
    "America/Noronha",
    "America/Belem",
    "America/Fortaleza",
    "America/Recife",
    "America/Araguaina",
    "America/Maceio",
    "America/Bahia",
    "America/Sao_Paulo",
    "America/Campo_Grande",
    "America/Cuiaba",
    "America/Santarem",
    "America/Porto_Velho",
    "America/Boa_Vista",
    "America/Manaus",
    "America/Eirunepe",
    "America/Rio_Branco"
  ],
  "BS": [
    "America/Nassau"
  ],
  "BT": [
    "Asia/Thimphu"
  ],
  "BW": [
    "Africa/Gaborone"
  ],
  "BY": [
    "Europe/Minsk"
  ],
  "BZ": [
    "America/Belize"
  ],
  "CA": [
    "America/St_Johns",
    "America/Halifax",
    "America/Glace_Bay",
    "America/Moncton",
    "America/Goose_Bay",
    "America/Blanc-Sablon",
    "America/Toronto",
    "America/Iqaluit",
    "America/Atikokan",
    "America/Winnipeg",
    "America/Resolute",
    "America/Rankin_Inlet",
    "America/Regina",
    "America/Swift_Current",
    "America/Edmonton",
    "America/Cambridge_Bay",
    "America/Inuvik",
    "America/Vancouver",
    "America/Creston",
    "America/Dawson_Creek",
    "America/Fort_Nelson",
    "America/Whitehorse",
    "America/Dawson"
  ],
  "CD": [
    "Africa/Kinshasa",
    "Africa/Lubumbashi"
  ],
  "CF": [
    "Africa/Bangui"
  ],
  "CG": [
    "Africa/Brazzaville"
  ],
  "CH": [
    "Europe/Zurich"
  ],
  "CI": [
    "Africa/Abidjan"
  ],
  "CL": [
    "America/Santiago",
    "America/Coyhaique",
    "America/Punta_Arenas",
    "Pacific/Easter"
  ],
  "CM": [
    "Africa/Douala"
  ],
  "CN": [
    "Asia/Shanghai",
    "Asia/Urumqi"
  ],
  "CO": [
    "America/Bogota"
  ],
  "CR": [
    "America/Costa_Rica"
  ],
  "CU": [
    "America/Havana"
  ],
  "CV": [
    "Atlantic/Cape_Verde"
  ],
  "CY": [
    "Asia/Nicosia",
    "Asia/Famagusta"
  ],
  "CZ": [
    "Europe/Prague"
  ],
  "DE": [
    "Europe/Berlin",
    "Europe/Busingen"
  ],
  "DJ": [
    "Africa/Djibouti"
  ],
  "DK": [
    "Europe/Copenhagen"
  ],
  "DM": [
    "America/Dominica"
  ],
  "DO": [
    "America/Santo_Domingo"
  ],
  "DZ": [
    "Africa/Algiers"
  ],
  "EC": [
    "America/Guayaquil",
    "Pacific/Galapagos"
  ],
  "EE": [
    "Europe/Tallinn"
  ],
  "EG": [
    "Africa/Cairo"
  ],
  "ER": [
    "Africa/Asmara"
  ],
  "ES": [
    "Europe/Madrid",
    "Africa/Ceuta",
    "Atlantic/Canary"
  ],
  "ET": [
    "Africa/Addis_Ababa"
  ],
  "FI": [
    "Europe/Helsinki"
  ],
  "FJ": [
    "Pacific/Fiji"
  ],
  "FM": [
    "Pacific/Chuuk",
    "Pacific/Pohnpei",
    "Pacific/Kosrae"
  ],
  "FR": [
    "Europe/Paris"
  ],
  "GA": [
    "Africa/Libreville"
  ],
  "GB": [
    "Europe/London"
  ],
  "GD": [
    "America/Grenada"
  ],
  "GE": [
    "Asia/Tbilisi"
  ],
  "GH": [
    "Africa/Accra"
  ],
  "GM": [
    "Africa/Banjul"
  ],
  "GN": [
    "Africa/Conakry"
  ],
  "GQ": [
    "Africa/Malabo"
  ],
  "GR": [
    "Europe/Athens"
  ],
  "GT": [
    "America/Guatemala"
  ],
  "GW": [
    "Africa/Bissau"
  ],
  "GY": [
    "America/Guyana"
  ],
  "HN": [
    "America/Tegucigalpa"
  ],
  "HR": [
    "Europe/Zagreb"
  ],
  "HT": [
    "America/Port-au-Prince"
  ],
  "HU": [
    "Europe/Budapest"
  ],
  "ID": [
    "Asia/Jakarta",
    "Asia/Pontianak",
    "Asia/Makassar",
    "Asia/Jayapura"
  ],
  "IE": [
    "Europe/Dublin"
  ],
  "IL": [
    "Asia/Jerusalem"
  ],
  "IN": [
    "Asia/Kolkata"
  ],
  "IQ": [
    "Asia/Baghdad"
  ],
  "IR": [
    "Asia/Tehran"
  ],
  "IS": [
    "Atlantic/Reykjavik"
  ],
  "IT": [
    "Europe/Rome"
  ],
  "JM": [
    "America/Jamaica"
  ],
  "JO": [
    "Asia/Amman"
  ],
  "JP": [
    "Asia/Tokyo"
  ],
  "KE": [
    "Africa/Nairobi"
  ],
  "KG": [
    "Asia/Bishkek"
  ],
  "KH": [
    "Asia/Phnom_Penh"
  ],
  "KI": [
    "Pacific/Tarawa",
    "Pacific/Kanton",
    "Pacific/Kiritimati"
  ],
  "KM": [
    "Indian/Comoro"
  ],
  "KN": [
    "America/St_Kitts"
  ],
  "KP": [
    "Asia/Pyongyang"
  ],
  "KR": [
    "Asia/Seoul"
  ],
  "KW": [
    "Asia/Kuwait"
  ],
  "KZ": [
    "Asia/Almaty",
    "Asia/Qyzylorda",
    "Asia/Qostanay",
    "Asia/Aqtobe",
    "Asia/Aqtau",
    "Asia/Atyrau",
    "Asia/Oral"
  ],
  "LA": [
    "Asia/Vientiane"
  ],
  "LB": [
    "Asia/Beirut"
  ],
  "LC": [
    "America/St_Lucia"
  ],
  "LI": [
    "Europe/Vaduz"
  ],
  "LK": [
    "Asia/Colombo"
  ],
  "LR": [
    "Africa/Monrovia"
  ],
  "LS": [
    "Africa/Maseru"
  ],
  "LT": [
    "Europe/Vilnius"
  ],
  "LU": [
    "Europe/Luxembourg"
  ],
  "LV": [
    "Europe/Riga"
  ],
  "LY": [
    "Africa/Tripoli"
  ],
  "MA": [
    "Africa/Casablanca"
  ],
  "MC": [
    "Europe/Monaco"
  ],
  "MD": [
    "Europe/Chisinau"
  ],
  "ME": [
    "Europe/Podgorica"
  ],
  "MG": [
    "Indian/Antananarivo"
  ],
  "MH": [
    "Pacific/Majuro",
    "Pacific/Kwajalein"
  ],
  "MK": [
    "Europe/Skopje"
  ],
  "ML": [
    "Africa/Bamako"
  ],
  "MM": [
    "Asia/Yangon"
  ],
  "MN": [
    "Asia/Ulaanbaatar",
    "Asia/Hovd"
  ],
  "MR": [
    "Africa/Nouakchott"
  ],
  "MT": [
    "Europe/Malta"
  ],
  "MU": [
    "Indian/Mauritius"
  ],
  "MV": [
    "Indian/Maldives"
  ],
  "MW": [
    "Africa/Blantyre"
  ],
  "MX": [
    "America/Mexico_City",
    "America/Cancun",
    "America/Merida",
    "America/Monterrey",
    "America/Matamoros",
    "America/Chihuahua",
    "America/Ciudad_Juarez",
    "America/Ojinaga",
    "America/Mazatlan",
    "America/Bahia_Banderas",
    "America/Hermosillo",
    "America/Tijuana"
  ],
  "MY": [
    "Asia/Kuala_Lumpur",
    "Asia/Kuching"
  ],
  "MZ": [
    "Africa/Maputo"
  ],
  "NA": [
    "Africa/Windhoek"
  ],
  "NE": [
    "Africa/Niamey"
  ],
  "NG": [
    "Africa/Lagos"
  ],
  "NI": [
    "America/Managua"
  ],
  "NL": [
    "Europe/Amsterdam"
  ],
  "NO": [
    "Europe/Oslo"
  ],
  "NP": [
    "Asia/Kathmandu"
  ],
  "NR": [
    "Pacific/Nauru"
  ],
  "NZ": [
    "Pacific/Auckland",
    "Pacific/Chatham"
  ],
  "OM": [
    "Asia/Muscat"
  ],
  "PA": [
    "America/Panama"
  ],
  "PE": [
    "America/Lima"
  ],
  "PG": [
    "Pacific/Port_Moresby",
    "Pacific/Bougainville"
  ],
  "PH": [
    "Asia/Manila"
  ],
  "PK": [
    "Asia/Karachi"
  ],
  "PL": [
    "Europe/Warsaw"
  ],
  "PS": [
    "Asia/Gaza",
    "Asia/Hebron"
  ],
  "PT": [
    "Europe/Lisbon",
    "Atlantic/Madeira",
    "Atlantic/Azores"
  ],
  "PW": [
    "Pacific/Palau"
  ],
  "PY": [
    "America/Asuncion"
  ],
  "QA": [
    "Asia/Qatar"
  ],
  "RO": [
    "Europe/Bucharest"
  ],
  "RS": [
    "Europe/Belgrade"
  ],
  "RU": [
    "Europe/Kaliningrad",
    "Europe/Moscow",
    "Europe/Kirov",
    "Europe/Volgograd",
    "Europe/Astrakhan",
    "Europe/Saratov",
    "Europe/Ulyanovsk",
    "Europe/Samara",
    "Asia/Yekaterinburg",
    "Asia/Omsk",
    "Asia/Novosibirsk",
    "Asia/Barnaul",
    "Asia/Tomsk",
    "Asia/Novokuznetsk",
    "Asia/Krasnoyarsk",
    "Asia/Irkutsk",
    "Asia/Chita",
    "Asia/Yakutsk",
    "Asia/Khandyga",
    "Asia/Vladivostok",
    "Asia/Ust-Nera",
    "Asia/Magadan",
    "Asia/Sakhalin",
    "Asia/Srednekolymsk",
    "Asia/Kamchatka",
    "Asia/Anadyr"
  ],
  "RW": [
    "Africa/Kigali"
  ],
  "SA": [
    "Asia/Riyadh"
  ],
  "SB": [
    "Pacific/Guadalcanal"
  ],
  "SC": [
    "Indian/Mahe"
  ],
  "SD": [
    "Africa/Khartoum"
  ],
  "SE": [
    "Europe/Stockholm"
  ],
  "SG": [
    "Asia/Singapore"
  ],
  "SI": [
    "Europe/Ljubljana"
  ],
  "SK": [
    "Europe/Bratislava"
  ],
  "SL": [
    "Africa/Freetown"
  ],
  "SM": [
    "Europe/San_Marino"
  ],
  "SN": [
    "Africa/Dakar"
  ],
  "SO": [
    "Africa/Mogadishu"
  ],
  "SR": [
    "America/Paramaribo"
  ],
  "SS": [
    "Africa/Juba"
  ],
  "ST": [
    "Africa/Sao_Tome"
  ],
  "SV": [
    "America/El_Salvador"
  ],
  "SY": [
    "Asia/Damascus"
  ],
  "SZ": [
    "Africa/Mbabane"
  ],
  "TD": [
    "Africa/Ndjamena"
  ],
  "TG": [
    "Africa/Lome"
  ],
  "TH": [
    "Asia/Bangkok"
  ],
  "TJ": [
    "Asia/Dushanbe"
  ],
  "TL": [
    "Asia/Dili"
  ],
  "TM": [
    "Asia/Ashgabat"
  ],
  "TN": [
    "Africa/Tunis"
  ],
  "TO": [
    "Pacific/Tongatapu"
  ],
  "TR": [
    "Europe/Istanbul"
  ],
  "TT": [
    "America/Port_of_Spain"
  ],
  "TV": [
    "Pacific/Funafuti"
  ],
  "TZ": [
    "Africa/Dar_es_Salaam"
  ],
  "UA": [
    "Europe/Simferopol",
    "Europe/Kyiv"
  ],
  "UG": [
    "Africa/Kampala"
  ],
  "US": [
    "America/New_York",
    "America/Detroit",
    "America/Kentucky/Louisville",
    "America/Kentucky/Monticello",
    "America/Indiana/Indianapolis",
    "America/Indiana/Vincennes",
    "America/Indiana/Winamac",
    "America/Indiana/Marengo",
    "America/Indiana/Petersburg",
    "America/Indiana/Vevay",
    "America/Chicago",
    "America/Indiana/Tell_City",
    "America/Indiana/Knox",
    "America/Menominee",
    "America/North_Dakota/Center",
    "America/North_Dakota/New_Salem",
    "America/North_Dakota/Beulah",
    "America/Denver",
    "America/Boise",
    "America/Phoenix",
    "America/Los_Angeles",
    "America/Anchorage",
    "America/Juneau",
    "America/Sitka",
    "America/Metlakatla",
    "America/Yakutat",
    "America/Nome",
    "America/Adak",
    "Pacific/Honolulu"
  ],
  "UY": [
    "America/Montevideo"
  ],
  "UZ": [
    "Asia/Samarkand",
    "Asia/Tashkent"
  ],
  "VA": [
    "Europe/Vatican"
  ],
  "VC": [
    "America/St_Vincent"
  ],
  "VE": [
    "America/Caracas"
  ],
  "VN": [
    "Asia/Ho_Chi_Minh"
  ],
  "VU": [
    "Pacific/Efate"
  ],
  "WS": [
    "Pacific/Apia"
  ],
  "YE": [
    "Asia/Aden"
  ],
  "ZA": [
    "Africa/Johannesburg"
  ],
  "ZM": [
    "Africa/Lusaka"
  ],
  "ZW": [
    "Africa/Harare"
  ]
};
  const names = new Intl.DisplayNames([lang,'en'],{type:'region'});
  const english = new Intl.DisplayNames(['en'],{type:'region'});
  const country = find('country'), city = find('city');
  const links = Array.from(document.querySelectorAll('#quote .row a'), el => [el,el.href]);
  const byName = new Intl.Collator(lang);
  const countries = Object.keys(zones).map(code => [code,names.of(code)]);
  countries.sort((a,b) => byName.compare(a[1],b[1]));
  for (const [code,name] of countries) country.add(new Option(name,code));
  country.add(new Option(country.dataset.other,'other'));
  const valid = zone => { try { clock(zone);return true; } catch { return false; } };
  const all = () => Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : Array.from(new Set(Object.values(zones).flat())).filter(valid).sort();
  function chooseZone() {
    selected = city.value ? clock(city.value) : null;
    find('compare').hidden = !selected;
    tick();
    for (const [link,original] of links) {
      if (!selected) {link.href=original; continue;}
      const place = country.value === 'other' ? '' : english.of(country.value)+' / ';
      link.href = original+encodeURIComponent('\n\n'+place+city.value);
    }
  }
  function chooseCountry() {
    city.options.length = 1;
    city.disabled = !country.value;
    let choices = (zones[country.value] || []).filter(valid);
    if (!choices.length && country.value) choices=all();
    for (const zone of choices) {
      const label = country.value === 'other' ? zone : zone.split('/').pop();
      city.add(new Option(label.replaceAll('_',' '),zone));
    }
    city.selectedIndex = choices.length === 1 ? 1 : 0;
    chooseZone();
  }
  country.addEventListener('change', chooseCountry);
  city.addEventListener('change', chooseZone);
  chooseCountry();
  find('planner').hidden=false;
})();
