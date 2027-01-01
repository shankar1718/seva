/* =========================================================
   Bhakti & Seva — Offline Vedic Panchangam Engine & Feed
   Uses Meeus Solar/Lunar Series + Lahiri Ayanamsa (Sidereal)
   ========================================================= */

(function () {
    const STORAGE_KEY = 'bhakti_seva_panchangam_feed_v1';

    const VAARAMS = [
        { en: 'Sunday', sa: 'Ravivaram', lord: 'Surya (Sun)' },
        { en: 'Monday', sa: 'Somavaram', lord: 'Chandra (Moon)' },
        { en: 'Tuesday', sa: 'Mangalavaram', lord: 'Mangala (Mars)' },
        { en: 'Wednesday', sa: 'Budhavaram', lord: 'Budha (Mercury)' },
        { en: 'Thursday', sa: 'Guruvaram', lord: 'Guru (Jupiter)' },
        { en: 'Friday', sa: 'Shukravaram', lord: 'Shukra (Venus)' },
        { en: 'Saturday', sa: 'Shanivaram', lord: 'Shani (Saturn)' }
    ];

    const TITHI_NAMES = [
        'Prathama', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
        'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
        'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima'
    ];

    const NAKSHATRAS = [
        { name: 'Ashwini', lord: 'Ketu' },
        { name: 'Bharani', lord: 'Shukra' },
        { name: 'Krittika', lord: 'Surya' },
        { name: 'Rohini', lord: 'Chandra' },
        { name: 'Mrigashirsha', lord: 'Mangala' },
        { name: 'Ardra', lord: 'Rahu' },
        { name: 'Punarvasu', lord: 'Guru' },
        { name: 'Pushya', lord: 'Shani' },
        { name: 'Ashlesha', lord: 'Budha' },
        { name: 'Magha', lord: 'Ketu' },
        { name: 'Purva Phalguni', lord: 'Shukra' },
        { name: 'Uttara Phalguni', lord: 'Surya' },
        { name: 'Hasta', lord: 'Chandra' },
        { name: 'Chitra', lord: 'Mangala' },
        { name: 'Swati', lord: 'Rahu' },
        { name: 'Vishakha', lord: 'Guru' },
        { name: 'Anuradha', lord: 'Shani' },
        { name: 'Jyeshtha', lord: 'Budha' },
        { name: 'Mula', lord: 'Ketu' },
        { name: 'Purva Ashadha', lord: 'Shukra' },
        { name: 'Uttara Ashadha', lord: 'Surya' },
        { name: 'Shravana', lord: 'Chandra' },
        { name: 'Dhanishta', lord: 'Mangala' },
        { name: 'Shatabhisha', lord: 'Rahu' },
        { name: 'Purva Bhadrapada', lord: 'Guru' },
        { name: 'Uttara Bhadrapada', lord: 'Shani' },
        { name: 'Revati', lord: 'Budha' }
    ];

    const YOGAS = [
        'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
        'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda',
        'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
        'Siddhi', 'Vyatipata', 'Variyan', 'Parigha', 'Shiva',
        'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma',
        'Indra', 'Vaidhriti'
    ];

    const MOVABLE_KARANAS = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garija', 'Vanija', 'Vishti (Bhadra)'];

    const RASHIS = [
        { sa: 'Mesha', en: 'Aries', lord: 'Mangala' },
        { sa: 'Vrishabha', en: 'Taurus', lord: 'Shukra' },
        { sa: 'Mithuna', en: 'Gemini', lord: 'Budha' },
        { sa: 'Karka', en: 'Cancer', lord: 'Chandra' },
        { sa: 'Simha', en: 'Leo', lord: 'Surya' },
        { sa: 'Kanya', en: 'Virgo', lord: 'Budha' },
        { sa: 'Tula', en: 'Libra', lord: 'Shukra' },
        { sa: 'Vrishchika', en: 'Scorpio', lord: 'Mangala' },
        { sa: 'Dhanu', en: 'Sagittarius', lord: 'Guru' },
        { sa: 'Makara', en: 'Capricorn', lord: 'Shani' },
        { sa: 'Kumbha', en: 'Aquarius', lord: 'Shani' },
        { sa: 'Meena', en: 'Pisces', lord: 'Guru' }
    ];

    const RAHU_SLOTS = [8, 2, 7, 5, 6, 4, 3];
    const YAMA_SLOTS = [5, 4, 3, 2, 1, 7, 6];
    const GULIKA_SLOTS = [7, 6, 5, 4, 3, 2, 1];

    const DEG = Math.PI / 180;
    const norm360 = x => ((x % 360) + 360) % 360;
    const sinD = x => Math.sin(x * DEG);

    function toJulianDay(year, month, day, hourFloatUTC) {
        let y = year;
        let m = month;
        if (m <= 2) {
            y -= 1;
            m += 12;
        }
        const A = Math.floor(y / 100);
        const B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (y + 4716))
            + Math.floor(30.6001 * (m + 1))
            + day + hourFloatUTC / 24 + B - 1524.5;
    }

    function sunTropicalLongitude(T) {
        const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
        const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
        const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sinD(M)
            + (0.019993 - 0.000101 * T) * sinD(2 * M)
            + 0.000289 * sinD(3 * M);
        const omega = 125.04 - 1934.136 * T;
        return norm360(L0 + C - 0.00569 - 0.00478 * sinD(omega));
    }

    function moonTropicalLongitude(T) {
        const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
        const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
        const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
        const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
        const F = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);

        const sumL =
            6.288774 * sinD(Mp)
            + 1.274027 * sinD(2 * D - Mp)
            + 0.658314 * sinD(2 * D)
            + 0.213618 * sinD(2 * Mp)
            - 0.185116 * sinD(M)
            - 0.114332 * sinD(2 * F)
            + 0.058793 * sinD(2 * D - 2 * Mp)
            + 0.057066 * sinD(2 * D - M - Mp)
            + 0.053322 * sinD(2 * D + Mp)
            + 0.045758 * sinD(2 * D - M)
            - 0.040923 * sinD(M - Mp)
            - 0.034720 * sinD(D)
            - 0.030383 * sinD(M + Mp)
            + 0.015327 * sinD(2 * D - 2 * F)
            - 0.012528 * sinD(Mp + 2 * F)
            + 0.010980 * sinD(Mp - 2 * F)
            + 0.010675 * sinD(4 * D - Mp)
            + 0.010034 * sinD(3 * Mp)
            + 0.008548 * sinD(4 * D - 2 * Mp)
            - 0.007888 * sinD(2 * D + M - Mp);

        return norm360(Lp + sumL);
    }

    function formatSlotRange(slot) {
        // Standard 8-segment 6:00 AM to 6:00 PM solar day (90 min each)
        const startMin = 360 + (slot - 1) * 90;
        const endMin = startMin + 90;
        return `${fmtMin(startMin)} – ${fmtMin(endMin)}`;
    }

    function fmtMin(totalMin) {
        const h24 = Math.floor(totalMin / 60) % 24;
        const m = totalMin % 60;
        const suffix = h24 >= 12 ? 'PM' : 'AM';
        const h12 = h24 % 12 || 12;
        return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
    }

    function formatTzOffset(offsetMin) {
        const sign = offsetMin >= 0 ? '+' : '-';
        const abs = Math.abs(offsetMin);
        const h = String(Math.floor(abs / 60)).padStart(2, '0');
        const m = String(abs % 60).padStart(2, '0');
        return `UTC${sign}${h}:${m}`;
    }

    function calculatePanchangam(dateStr, timeStr, tzOffsetMin) {
        const [year, month, day] = dateStr.split('-').map(Number);
        const [hour, minute] = (timeStr || '06:00').split(':').map(Number);
        if (!year || !month || !day) return null;

        const localHours = (hour || 0) + (minute || 0) / 60;
        const utcHours = localHours - tzOffsetMin / 60;
        const jd = toJulianDay(year, month, day, utcHours);
        const T = (jd - 2451545.0) / 36525.0;

        const sunTrop = sunTropicalLongitude(T);
        const moonTrop = moonTropicalLongitude(T);
        const ayanamsa = 23.853056 + 1.3969713 * T + 0.000308 * T * T;

        const sidSun = norm360(sunTrop - ayanamsa);
        const sidMoon = norm360(moonTrop - ayanamsa);
        const diff = norm360(moonTrop - sunTrop);

        const dayIdx = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
        const vaaram = VAARAMS[dayIdx];

        const tithiFloat = diff / 12;
        const tithiIdx = Math.floor(tithiFloat);
        const paksha = tithiIdx < 15 ? 'Shukla Paksha' : 'Krishna Paksha';
        const tithiInPaksha = tithiIdx % 15;
        const tithiName = tithiIdx === 29 ? 'Amavasya' : TITHI_NAMES[tithiInPaksha];
        const tithiPct = Math.round((tithiFloat - tithiIdx) * 100);

        const nakSpan = 360 / 27;
        const nakFloat = sidMoon / nakSpan;
        const nakIdx = Math.floor(nakFloat);
        const nakObj = NAKSHATRAS[nakIdx];
        const pada = Math.floor((sidMoon % nakSpan) / (nakSpan / 4)) + 1;
        const nakPct = Math.round((nakFloat - nakIdx) * 100);

        const yogaFloat = norm360(sidSun + sidMoon) / nakSpan;
        const yogaIdx = Math.floor(yogaFloat);
        const yogaName = YOGAS[yogaIdx];

        const karanaNum = Math.floor(diff / 6);
        let karanaName = '';
        if (karanaNum === 0) karanaName = 'Kimstughna';
        else if (karanaNum === 57) karanaName = 'Shakuni';
        else if (karanaNum === 58) karanaName = 'Chatushpada';
        else if (karanaNum === 59) karanaName = 'Nagava';
        else karanaName = MOVABLE_KARANAS[(karanaNum - 1) % 7];

        const moonRashi = RASHIS[Math.floor(sidMoon / 30)];
        const sunRashi = RASHIS[Math.floor(sidSun / 30)];

        return {
            dateStr,
            timeStr: timeStr || '06:00',
            tzOffsetMin,
            tzLabel: formatTzOffset(tzOffsetMin),
            vaaram: vaaram.en,
            vaaramSa: vaaram.sa,
            vaaramLord: vaaram.lord,
            paksha,
            tithi: tithiName,
            tithiPct,
            nakshatra: nakObj.name,
            nakshatraLord: nakObj.lord,
            pada,
            nakPct,
            yoga: yogaName,
            karana: karanaName,
            moonRashi: `${moonRashi.sa} (${moonRashi.en})`,
            moonRashiLord: moonRashi.lord,
            sunRashi: `${sunRashi.sa} (${sunRashi.en})`,
            rahuKaal: formatSlotRange(RAHU_SLOTS[dayIdx]),
            yamagandam: formatSlotRange(YAMA_SLOTS[dayIdx]),
            gulikaKaal: formatSlotRange(GULIKA_SLOTS[dayIdx]),
            abhijit: '11:36 AM – 12:24 PM',
            ayanamsa: ayanamsa.toFixed(2)
        };
    }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function notify(msg) {
        if (typeof window.showToast === 'function') window.showToast(msg);
    }

    // Feed State
    let panchangamFeed = [];
    let currentResult = null;
    let feedSearch = '';

    function loadFeed() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            panchangamFeed = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(panchangamFeed)) panchangamFeed = [];
        } catch {
            panchangamFeed = [];
        }
    }

    function saveFeed() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(panchangamFeed));
        } catch {
            notify('Storage full — remove old Panchangam entries.');
        }
    }

    function setInputsToNow() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        document.getElementById('panchDate').value = `${y}-${m}-${d}`;
        document.getElementById('panchTime').value = `${hh}:${mm}`;
    }

    function ensureTzOption(tzOffsetMin) {
        const sel = document.getElementById('panchTz');
        const exists = [...sel.options].some(o => Number(o.value) === tzOffsetMin);
        if (!exists) {
            const opt = document.createElement('option');
            opt.value = String(tzOffsetMin);
            opt.textContent = `${formatTzOffset(tzOffsetMin)} (Local)`;
            sel.prepend(opt);
        }
        sel.value = String(tzOffsetMin);
    }

    function formatDisplayDate(dateStr, timeStr) {
        const [y, m, d] = dateStr.split('-').map(Number);
        const dt = new Date(y, m - 1, d);
        const niceDate = dt.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
        const [hh, mm] = (timeStr || '00:00').split(':').map(Number);
        const suffix = hh >= 12 ? 'PM' : 'AM';
        const h12 = hh % 12 || 12;
        return `${niceDate} · ${h12}:${String(mm).padStart(2, '0')} ${suffix}`;
    }

    function renderResult(p, nameLabel) {
        const wrap = document.getElementById('panchResultCard');
        if (!p || !wrap) return;
        currentResult = { ...p, name: nameLabel || 'Daily Panchangam' };

        wrap.innerHTML = `
            <div class="panch-res-head">
                <div>
                    <span class="eyebrow">${escapeHtml(currentResult.name)}</span>
                    <h3>${escapeHtml(p.vaaram)} <span class="muted-inline">(${escapeHtml(p.vaaramSa)})</span></h3>
                    <p class="muted-text">${escapeHtml(formatDisplayDate(p.dateStr, p.timeStr))} · ${escapeHtml(p.tzLabel)} · Lord: ${escapeHtml(p.vaaramLord)}</p>
                </div>
                <div class="panch-res-actions">
                    <button type="button" class="btn btn-primary btn-sm" id="savePanchBtn">Save to Feed</button>
                    <button type="button" class="btn btn-secondary btn-sm" id="copyPanchBtn">Copy</button>
                </div>
            </div>

            <div class="panch-limbs-grid">
                <div class="panch-limb">
                    <span class="limb-label">Tithi</span>
                    <strong class="limb-val">${escapeHtml(p.paksha)}</strong>
                    <span class="limb-sub">${escapeHtml(p.tithi)} (${p.tithiPct}% elapsed)</span>
                </div>
                <div class="panch-limb">
                    <span class="limb-label">Nakshatram</span>
                    <strong class="limb-val">${escapeHtml(p.nakshatra)} — Pada ${p.pada}</strong>
                    <span class="limb-sub">Lord: ${escapeHtml(p.nakshatraLord)} (${p.nakPct}%)</span>
                </div>
                <div class="panch-limb">
                    <span class="limb-label">Yogam</span>
                    <strong class="limb-val">${escapeHtml(p.yoga)}</strong>
                    <span class="limb-sub">Nitya Yoga</span>
                </div>
                <div class="panch-limb">
                    <span class="limb-label">Karanam</span>
                    <strong class="limb-val">${escapeHtml(p.karana)}</strong>
                    <span class="limb-sub">Half-tithi</span>
                </div>
                <div class="panch-limb">
                    <span class="limb-label">Janma Rashi (Moon)</span>
                    <strong class="limb-val">${escapeHtml(p.moonRashi)}</strong>
                    <span class="limb-sub">Rashi Lord: ${escapeHtml(p.moonRashiLord)}</span>
                </div>
                <div class="panch-limb">
                    <span class="limb-label">Surya Rashi (Sun)</span>
                    <strong class="limb-val">${escapeHtml(p.sunRashi)}</strong>
                    <span class="limb-sub">Lahiri Ayanamsa ${escapeHtml(p.ayanamsa)}°</span>
                </div>
            </div>

            <div class="panch-kaal-row">
                <div class="kaal-chip"><strong>Rahu Kaal:</strong> ${escapeHtml(p.rahuKaal)}</div>
                <div class="kaal-chip"><strong>Yamagandam:</strong> ${escapeHtml(p.yamagandam)}</div>
                <div class="kaal-chip"><strong>Gulika Kaal:</strong> ${escapeHtml(p.gulikaKaal)}</div>
                <div class="kaal-chip good"><strong>Abhijit:</strong> ${escapeHtml(p.abhijit)}</div>
            </div>
        `;

        document.getElementById('savePanchBtn')?.addEventListener('click', () => {
            if (!currentResult) return;
            const entry = {
                id: `panch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                savedAt: Date.now(),
                ...currentResult
            };
            panchangamFeed.unshift(entry);
            saveFeed();
            renderFeed();
            notify(`Saved ${entry.name}’s Panchangam to the feed.`);
        });

        document.getElementById('copyPanchBtn')?.addEventListener('click', () => {
            if (!currentResult) return;
            const text = formatPanchText(currentResult);
            navigator.clipboard?.writeText(text).then(
                () => notify('Panchangam copied to clipboard.'),
                () => notify('Could not copy automatically.')
            );
        });
    }

    function formatPanchText(item) {
        return [
            `🕉 Panchangam — ${item.name}`,
            `Date & Time: ${formatDisplayDate(item.dateStr, item.timeStr)} (${item.tzLabel})`,
            `Vaaram: ${item.vaaram} (${item.vaaramSa})`,
            `Tithi: ${item.paksha}, ${item.tithi}`,
            `Nakshatram: ${item.nakshatra}, Pada ${item.pada} (${item.nakshatraLord})`,
            `Yogam: ${item.yoga} | Karanam: ${item.karana}`,
            `Moon Rashi: ${item.moonRashi} | Sun Rashi: ${item.sunRashi}`,
            `Rahu Kaal (approx): ${item.rahuKaal} | Abhijit: ${item.abhijit}`
        ].join('\n');
    }

    function renderFeed() {
        const list = document.getElementById('panchFeedList');
        const empty = document.getElementById('panchFeedEmpty');
        const countEl = document.getElementById('panchFeedCount');
        if (!list) return;

        countEl.textContent = panchangamFeed.length;

        const filtered = panchangamFeed.filter(it => {
            if (!feedSearch) return true;
            const hay = `${it.name} ${it.dateStr} ${it.nakshatra} ${it.tithi} ${it.paksha} ${it.moonRashi} ${it.vaaram}`.toLowerCase();
            return hay.includes(feedSearch);
        });

        if (filtered.length === 0) {
            list.innerHTML = '';
            empty.hidden = false;
            return;
        }

        empty.hidden = true;
        list.innerHTML = filtered.map(it => `
            <article class="panch-feed-card" data-panch-id="${escapeHtml(it.id)}">
                <div class="panch-feed-top">
                    <div>
                        <h4 class="panch-person-name">${escapeHtml(it.name)}</h4>
                        <span class="panch-person-dt">${escapeHtml(formatDisplayDate(it.dateStr, it.timeStr))} · ${escapeHtml(it.tzLabel)}</span>
                    </div>
                    <span class="tag-badge">${escapeHtml(it.vaaramSa)}</span>
                </div>
                <div class="panch-feed-facts">
                    <span><strong>Tithi:</strong> ${escapeHtml(it.paksha)} ${escapeHtml(it.tithi)}</span>
                    <span><strong>Nakshatra:</strong> ${escapeHtml(it.nakshatra)} (Pada ${escapeHtml(it.pada)})</span>
                    <span><strong>Rashi:</strong> ${escapeHtml(it.moonRashi)}</span>
                    <span><strong>Yogam / Karanam:</strong> ${escapeHtml(it.yoga)} · ${escapeHtml(it.karana)}</span>
                </div>
                <div class="panch-feed-actions">
                    <button type="button" class="action-btn" data-panch-action="load" data-id="${escapeHtml(it.id)}">View Details</button>
                    <button type="button" class="action-btn" data-panch-action="copy" data-id="${escapeHtml(it.id)}">Copy</button>
                    <button type="button" class="action-btn danger" data-panch-action="delete" data-id="${escapeHtml(it.id)}">Delete</button>
                </div>
            </article>
        `).join('');
    }

    function runLookup() {
        const name = document.getElementById('panchName').value.trim() || 'Checked Panchangam';
        const dateStr = document.getElementById('panchDate').value;
        const timeStr = document.getElementById('panchTime').value || '06:00';
        const tzOffsetMin = Number(document.getElementById('panchTz').value);
        const res = calculatePanchangam(dateStr, timeStr, tzOffsetMin);
        if (!res) {
            notify('Please choose a valid date.');
            return;
        }
        renderResult(res, name);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const section = document.getElementById('panchangam');
        if (!section) return;

        loadFeed();
        const browserTzMin = -new Date().getTimezoneOffset();
        ensureTzOption(browserTzMin);
        setInputsToNow();

        // Render Today's live Panchangam immediately
        const initial = calculatePanchangam(
            document.getElementById('panchDate').value,
            document.getElementById('panchTime').value,
            Number(document.getElementById('panchTz').value)
        );
        if (initial) renderResult(initial, 'Today’s Live Panchangam');
        renderFeed();

        document.getElementById('panchForm').addEventListener('submit', e => {
            e.preventDefault();
            runLookup();
        });

        document.getElementById('panchNowBtn').addEventListener('click', () => {
            document.getElementById('panchName').value = '';
            setInputsToNow();
            const res = calculatePanchangam(
                document.getElementById('panchDate').value,
                document.getElementById('panchTime').value,
                Number(document.getElementById('panchTz').value)
            );
            if (res) renderResult(res, 'Today’s Live Panchangam');
        });

        document.getElementById('panchSearchInput').addEventListener('input', e => {
            feedSearch = e.target.value.trim().toLowerCase();
            renderFeed();
        });

        document.getElementById('panchFeedList').addEventListener('click', e => {
            const btn = e.target.closest('[data-panch-action]');
            if (!btn) return;
            const id = btn.dataset.id;
            const item = panchangamFeed.find(x => x.id === id);
            if (!item) return;

            if (btn.dataset.panchAction === 'load') {
                document.getElementById('panchName').value = item.name;
                document.getElementById('panchDate').value = item.dateStr;
                document.getElementById('panchTime').value = item.timeStr;
                ensureTzOption(item.tzOffsetMin);
                renderResult(item, item.name);
                document.getElementById('panchResultCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else if (btn.dataset.panchAction === 'copy') {
                navigator.clipboard?.writeText(formatPanchText(item)).then(
                    () => notify('Panchangam copied.'),
                    () => notify('Could not copy automatically.')
                );
            } else if (btn.dataset.panchAction === 'delete') {
                if (confirm(`Remove ${item.name}’s Panchangam from the feed?`)) {
                    panchangamFeed = panchangamFeed.filter(x => x.id !== id);
                    saveFeed();
                    renderFeed();
                    notify('Entry removed.');
                }
            }
        });
    });
})();
