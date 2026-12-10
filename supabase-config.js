
// Multi-school connection config.
// The app first asks for a SCHOOL CODE, then asks for that school's login credentials.
// Uses the same Supabase project as Teacher Diary and Daily Transaction Ledger.
// To add a school: add one entry below (code in UPPER CASE).
// Only the publishable (anon) key belongs here.
// NEVER put a service-role key in this file.

window.SCHOOLS = {
    // code : { name, url, key }
    'DPSS': {
        name: 'DPSS',
        url: 'https://lntvobybgpnsixyxigku.supabase.co',
        key: 'sb_publishable_2Z_SZDYa5ohZ_KKIskcXSQ_ZfppUo4r'
    },
    'PVN': {
        name: 'PVN',
        url: 'https://kvwjpzowmqhwlehrbxwx.supabase.co',
        key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2d2pwem93bXFod2xlaHJieHd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU5MDgxMzAsImV4cCI6MjEwMTQ4NDEzMH0.k26mTp7V8Hk6pVw1Nn2uhqZcsCUbufgs8EgiyOJ4pWo'
    }
    // 'ABC': { name: 'ABC Public School', url: 'https://xxxx.supabase.co', key: 'sb_publishable_...' },
};

(function () {
    var CODE_KEY = 'school-code';

    window.schoolCodeLookup = function (code) {
        code = String(code || '').trim().toUpperCase();
        return Object.prototype.hasOwnProperty.call(window.SCHOOLS, code)
            ? { code: code, cfg: window.SCHOOLS[code] }
            : null;
    };

    function fromUrl() {
        try {
            return new URLSearchParams(location.search).get('school') || '';
        } catch (e) {
            return '';
        }
    }

    window.getSavedSchoolCode = function () {
        var c = '';
        try {
            c = localStorage.getItem(CODE_KEY) || '';
        } catch (e) { }
        return c || fromUrl();
    };

    window.saveSchoolCode = function (c) {
        try {
            localStorage.setItem(CODE_KEY, c);
            return localStorage.getItem(CODE_KEY) === c;
        } catch (e) {
            return false;
        }
    };

    window.changeSchool = function () {
        try {
            localStorage.removeItem(CODE_KEY);
            localStorage.removeItem('school-auth');
            localStorage.removeItem('cachedProfile');
            localStorage.removeItem('userRole');
        } catch (e) { }
        location.replace(location.pathname);
    };

    var hit = window.schoolCodeLookup(window.getSavedSchoolCode());

    if (hit) {
        window.SCHOOL_CODE = hit.code;
        window.SCHOOL_NAME = hit.cfg.name;
        window.SCHOOL_SUPABASE = {
            url: hit.cfg.url,
            key: hit.cfg.key
        };
    }
})();
