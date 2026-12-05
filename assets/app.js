/* شقتك — نسخة تجريبية: من غير سيرفر، والتخزين في المتصفح بس */
(function () {
  'use strict';

  var STORAGE_KEY = 'flat-mine.v1';

  var seeds = [
    {
      id: 'seed-1',
      number: 1,
      title: 'شقة 120 متر في المعادي',
      neighborhood: 'المعادي',
      area: 120,
      rooms: 3,
      baths: 2,
      floor: 4,
      price: 2950000,
      phone: '0100 000 0001',
      description: 'تشطيب سوبر لوكس، فيو مفتوح على شارع هادي، وقريبة من مترو المعادي. المطبخ أمريكي والشقة فيها عداد كهربا ومياه مستقل.',
      photoKey: 'living'
    },
    {
      id: 'seed-2',
      number: 2,
      title: 'شقة 145 متر في التجمع الخامس',
      neighborhood: 'القاهرة الجديدة',
      area: 145,
      rooms: 3,
      baths: 3,
      floor: 2,
      price: 4300000,
      phone: '0100 000 0002',
      description: 'جوّه كمبوند فيه أمن 24 ساعة وجراج وحديقة مشتركة. الشقة على البحرية ومطبخها كبير.',
      photoKey: 'kitchen'
    },
    {
      id: 'seed-3',
      number: 3,
      title: 'شقة 95 متر في الشيخ زايد',
      neighborhood: 'الشيخ زايد',
      area: 95,
      rooms: 2,
      baths: 2,
      floor: 3,
      price: 3150000,
      phone: '0100 000 0003',
      description: 'بلكونة واسعة على شارع مليان شجر، وقريبة من مول العرب. الشقة مفروشة جزئيًا.',
      photoKey: 'balcony'
    },
    {
      id: 'seed-4',
      number: 4,
      title: 'شقة 170 متر في سموحة',
      neighborhood: 'الإسكندرية',
      area: 170,
      rooms: 4,
      baths: 2,
      floor: 5,
      price: 3800000,
      phone: '0100 000 0004',
      description: 'دور أخير بسطح مستقل، وغرفة ماستر بحمام. قريبة من الترام وشارع فوزي معاذ.',
      photoKey: 'bedroom'
    }
  ];

  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.4"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 18h18"/><path d="M7 10V7h10v3"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M8 19l-1 2M16 19l1 2"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h6V4"/></svg>',
    floor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V9l7-5 7 5v12"/><path d="M5 21h14"/><path d="M10 21v-5h4v5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.4 2.1L8.1 9.6a16 16 0 0 0 6.3 6.3l1.2-1.2a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>'
  };

  var escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (ch) {
      return escapeMap[ch];
    });
  }

  function money(value) {
    return new Intl.NumberFormat('en-US').format(value) + ' ج.م';
  }

  function roomsText(n) {
    return n === 1 ? 'غرفة واحدة' : n === 2 ? 'غرفتان' : n + ' غرف';
  }

  function bathsText(n) {
    return n === 1 ? 'حمام' : n === 2 ? 'حمامان' : n + ' حمام';
  }

  function floorText(n) {
    return n === 0 ? 'الدور الأرضي' : 'الدور ' + n;
  }

  function readMine() {
    try {
      var parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function writeMine(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (error) {
      return false;
    }
  }

  function allListings() {
    return readMine().concat(seeds);
  }

  var filters = { query: '', hood: 'all', rooms: 'all', maxPrice: 'all' };
  var published = null;

  function cardHtml(listing) {
    var photo = listing.photoKey
      ? '<div class="flat-photo photo-' + esc(listing.photoKey) + '" role="img" aria-label="صورة توضيحية لغرفة في شقة ' + listing.area + ' متر في ' + esc(listing.neighborhood) + '"></div>'
      : '<div class="flat-noimg">من غير صورة</div>';

    return '<article class="flat-card">' +
        '<div class="flat-photo-wrap">' +
          photo +
          '<span class="flat-price">' + money(listing.price) + '</span>' +
          (listing.mine ? '<span class="flat-badge">إعلانك</span>' : '') +
        '</div>' +
        '<div class="flat-body">' +
          '<h2 class="flat-title">' + esc(listing.title) + '</h2>' +
          '<p class="flat-loc">' + ICON.pin + esc(listing.neighborhood) + '<span class="flat-num">إعلان رقم ' + listing.number + '</span></p>' +
          '<p class="flat-specs">' +
            '<span class="flat-spec">' + ICON.bed + roomsText(listing.rooms) + '</span>' +
            '<span class="flat-spec">' + ICON.bath + bathsText(listing.baths) + '</span>' +
            '<span class="flat-spec">' + ICON.area + listing.area + ' م²</span>' +
            '<span class="flat-spec">' + ICON.floor + floorText(listing.floor) + '</span>' +
          '</p>' +
          '<p class="flat-desc">' + esc(listing.description) + '</p>' +
          '<div class="flat-contact">' +
            '<span class="flat-phone" dir="ltr">' + ICON.phone + esc(listing.phone) + '</span>' +
            '<button class="btn btn-call" type="button" data-copy="' + esc(listing.phone) + '">انسخ الرقم</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function filterMatches(listing) {
    if (filters.hood !== 'all' && listing.neighborhood !== filters.hood) return false;
    if (filters.rooms !== 'all') {
      if (filters.rooms === '4') {
        if (listing.rooms < 4) return false;
      } else if (listing.rooms !== Number(filters.rooms)) {
        return false;
      }
    }
    if (filters.maxPrice !== 'all' && listing.price > Number(filters.maxPrice)) return false;
    var text = filters.query.trim().toLowerCase();
    if (text) {
      var hay = (listing.title + ' ' + listing.neighborhood + ' ' + listing.description).toLowerCase();
      if (hay.indexOf(text) === -1) return false;
    }
    return true;
  }

  function filtersOn() {
    return filters.query.trim() !== '' || filters.hood !== 'all' || filters.rooms !== 'all' || filters.maxPrice !== 'all';
  }

  function optionsHtml(list, current) {
    return list.map(function (pair) {
      return '<option value="' + esc(pair[0]) + '"' + (current === pair[0] ? ' selected' : '') + '>' + esc(pair[1]) + '</option>';
    }).join('');
  }

  function browseHtml() {
    var listings = allListings();
    var names = [];
    listings.forEach(function (listing) {
      if (names.indexOf(listing.neighborhood) === -1) names.push(listing.neighborhood);
    });

    var hoods = [['all', 'كل الأحياء']].concat(names.map(function (name) { return [name, name]; }));
    var rooms = [['all', 'أي عدد'], ['2', '2 غرف'], ['3', '3 غرف'], ['4', '4 غرف وأكتر']];
    var prices = [['all', 'أي سعر'], ['3500000', 'لحد 3.5 مليون'], ['4000000', 'لحد 4 مليون'], ['4500000', 'لحد 4.5 مليون']];

    return '<section class="filter-bar" aria-label="بحث وفلاتر الشقق">' +
        '<div class="filters">' +
          '<div class="field field-search"><label for="f-query">بحث</label>' +
            '<input id="f-query" type="search" autocomplete="off" placeholder="اكتب حي أو وصف…" value="' + esc(filters.query) + '"></div>' +
          '<div class="field"><label for="f-hood">الحي</label>' +
            '<select id="f-hood">' + optionsHtml(hoods, filters.hood) + '</select></div>' +
          '<div class="field"><label for="f-rooms">الغرف</label>' +
            '<select id="f-rooms">' + optionsHtml(rooms, filters.rooms) + '</select></div>' +
          '<div class="field"><label for="f-max">أقصى سعر</label>' +
            '<select id="f-max">' + optionsHtml(prices, filters.maxPrice) + '</select></div>' +
          '<div class="field field-clear"><button class="btn btn-ghost" type="button" id="clear-filters">امسح الفلاتر</button></div>' +
        '</div>' +
      '</section>' +
      '<div class="results-head">' +
        '<h2 class="group-title">الشقق المتاحة</h2>' +
        '<p class="count" id="count"></p>' +
      '</div>' +
      '<div id="results"></div>';
  }

  function paintResults() {
    var listings = allListings();
    var visible = listings.filter(filterMatches);
    var count = document.getElementById('count');
    var results = document.getElementById('results');
    var clear = document.getElementById('clear-filters');
    if (!count || !results) return;

    count.textContent = 'ظاهر ' + visible.length + ' من ' + listings.length + ' شقة' + (filtersOn() ? ' بعد الفلترة' : '');
    if (clear) clear.hidden = !filtersOn();

    results.innerHTML = visible.length === 0
      ? '<div class="callout is-note"><h3>مفيش شقق مطابقة</h3><p>جرب تشيل فلتر أو تغيّر الحي.</p></div>'
      : '<div class="flat-grid">' + visible.map(cardHtml).join('') + '</div>';
  }

  function attachFilters() {
    var query = document.getElementById('f-query');
    var hood = document.getElementById('f-hood');
    var rooms = document.getElementById('f-rooms');
    var max = document.getElementById('f-max');
    var clear = document.getElementById('clear-filters');

    query.addEventListener('input', function () { filters.query = query.value; paintResults(); });
    hood.addEventListener('change', function () { filters.hood = hood.value; paintResults(); });
    rooms.addEventListener('change', function () { filters.rooms = rooms.value; paintResults(); });
    max.addEventListener('change', function () { filters.maxPrice = max.value; paintResults(); });

    if (clear) {
      clear.addEventListener('click', function () {
        filters = { query: '', hood: 'all', rooms: 'all', maxPrice: 'all' };
        query.value = '';
        hood.value = 'all';
        rooms.value = 'all';
        max.value = 'all';
        paintResults();
      });
    }

    paintResults();
  }

  function fieldHtml(name, label, type) {
    return '<div class="field"><label for="p-' + name + '">' + label + '</label>' +
      '<input id="p-' + name + '" name="' + name + '" type="' + (type || 'text') + '" autocomplete="off"></div>';
  }

  function postHtml() {
    if (published) {
      return '<section class="group post-done">' +
          '<h2 class="group-title">تم النشر</h2>' +
          '<div class="callout is-note"><h3>شقتك نزلت في القائمة</h3>' +
            '<p>رقمها ' + published.number + '. هتلاقيها فوق في صفحة الشقق.</p></div>' +
          '<p><a class="btn btn-secondary" href="#/">شوفها في القائمة</a></p>' +
          '<div class="flat-single">' + cardHtml(published) + '</div>' +
          '<p class="error" id="saved-note"></p>' +
          '<button class="btn btn-ghost" type="button" id="again">انشر شقة تانية</button>' +
        '</section>';
    }

    return '<section class="group post-card">' +
        '<h2 class="group-title">بيانات الشقة</h2>' +
        '<form id="post-form" novalidate>' +
          '<div class="form-grid">' +
            fieldHtml('title', 'عنوان الإعلان') +
            fieldHtml('neighborhood', 'الحي') +
            fieldHtml('area', 'المساحة (متر)') +
            fieldHtml('rooms', 'عدد الغرف') +
            fieldHtml('baths', 'عدد الحمامات') +
            fieldHtml('floor', 'الدور') +
            fieldHtml('price', 'السعر (جنيه)') +
            fieldHtml('phone', 'رقم الموبايل') +
          '</div>' +
          '<div class="field" style="margin-bottom:12px"><label for="p-description">وصف قصير للشقة</label>' +
            '<textarea id="p-description" name="description"></textarea></div>' +
          '<button class="btn btn-primary" type="submit">انشر الشقة</button>' +
          '<p class="error" id="form-error" role="status"></p>' +
        '</form>' +
      '</section>' +
      '<div class="callout is-warning"><h3>دي نسخة تجريبية</h3>' +
        '<p>الشقة اللي تنشرها بتتحفظ على الجهاز اللي أنت فاتح منه الصفحة، ومش بيشوفها حد تاني. رفع الصور هييجي في النسخة الحقيقية.</p></div>';
  }

  function attachPostForm() {
    var form = document.getElementById('post-form');

    if (!form) {
      var again = document.getElementById('again');
      if (again) {
        again.addEventListener('click', function () {
          published = null;
          render();
        });
      }
      return;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var error = document.getElementById('form-error');
      var value = function (name) {
        var el = form.elements[name];
        return el ? String(el.value || '') : '';
      };

      var missing = [];
      if (!value('title').trim()) missing.push('عنوان الإعلان');
      if (!value('neighborhood').trim()) missing.push('الحي');
      if (!value('area').trim()) missing.push('المساحة');
      if (!value('rooms').trim()) missing.push('عدد الغرف');
      if (!value('price').trim()) missing.push('السعر');
      if (!value('phone').trim()) missing.push('رقم الموبايل');
      if (missing.length > 0) {
        error.textContent = 'ناقص: ' + missing.join('، ') + '.';
        return;
      }

      var area = Number(value('area').replace(/[^\d.]/g, ''));
      var price = Number(value('price').replace(/[^\d.]/g, ''));
      if (!isFinite(area) || area <= 0 || !isFinite(price) || price <= 0) {
        error.textContent = 'المساحة والسعر لازم يكونوا أرقام.';
        return;
      }

      var listings = allListings();
      var nextNumber = listings.reduce(function (high, listing) {
        return Math.max(high, listing.number);
      }, 0) + 1;

      var listing = {
        id: 'mine-' + Date.now(),
        number: nextNumber,
        title: value('title').trim(),
        neighborhood: value('neighborhood').trim(),
        area: area,
        rooms: Number(value('rooms').replace(/[^\d]/g, '')) || 1,
        baths: Number(value('baths').replace(/[^\d]/g, '')) || 1,
        floor: Number(value('floor').replace(/[^\d]/g, '')) || 0,
        price: price,
        phone: value('phone').trim(),
        description: value('description').trim() || 'من غير وصف.',
        photoKey: '',
        mine: true
      };

      var mine = readMine();
      mine.push(listing);
      var saved = writeMine(mine);

      published = listing;
      render();

      if (!saved) {
        var note = document.getElementById('saved-note');
        if (note) note.textContent = 'الشقة ظاهرة دلوقتي، بس المتصفح مش سامح بالحفظ، فهتختفي لو عملت تحديث.';
      }
    });
  }

  function render() {
    var app = document.getElementById('app');
    var listings = allListings();
    var route = (location.hash || '#/').replace(/^#/, '');
    var isPost = route.indexOf('/post') === 0;

    document.getElementById('fact').textContent = listings.length + ' شقق معروضة';

    var links = document.querySelectorAll('[data-nav]');
    Array.prototype.forEach.call(links, function (link) {
      if ((link.getAttribute('data-nav') === 'post') === isPost) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    app.innerHTML = isPost ? postHtml() : browseHtml();

    if (isPost) {
      attachPostForm();
    } else {
      attachFilters();
    }
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('[data-copy]') : null;
    if (!button) return;
    var text = button.getAttribute('data-copy');
    var done = function () {
      var original = 'انسخ الرقم';
      button.textContent = 'اتنسخ ✓';
      setTimeout(function () { button.textContent = original; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else {
      done();
    }
  });

  window.addEventListener('hashchange', render);
  render();
})();
