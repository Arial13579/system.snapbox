/* הודעת עוגיות. הכללה: <script src="cookie-consent.js"></script> לפני </body>. */
(function(){
    var KEY = 'sb_cookie_ack_v1';

    function acked(){ try { return localStorage.getItem(KEY) === '1'; } catch(e){ return false; } }
    function ack(){
        try { localStorage.setItem(KEY, '1'); } catch(e){}
        var bar = document.getElementById('cookie-bar');
        if (bar) bar.remove();
        document.documentElement.classList.remove('has-cookie-bar');
    }

    function injectStyles(){
        var css =
            '#cookie-bar{ position:fixed; left:12px; right:12px; bottom:calc(12px + env(safe-area-inset-bottom)); z-index:980;' +
                'max-width:560px; margin:0 auto; background:#1B1B1F; color:#F5F5F5; border:0; border-radius:16px;' +
                'box-shadow:0 12px 30px -10px rgba(0,0,0,.5); display:flex; flex-wrap:wrap; gap:8px 12px; align-items:center; justify-content:space-between;' +
                'padding:9px 12px; font-family:Heebo,"IBM Plex Sans Hebrew",Assistant,system-ui,sans-serif; font-size:12.5px; }' +
            '#cookie-bar p{ margin:0; flex:1 1 220px; line-height:1.5; }' +
            '#cookie-bar a{ color:#fff; font-weight:700; text-decoration:underline; }' +
            '#cookie-bar button{ flex:none; border:2px solid #F3EEE4; border-radius:999px; padding:6px 14px; font-weight:800;' +
                'font-family:Heebo,"IBM Plex Sans Hebrew",Assistant,sans-serif; font-size:13px; cursor:pointer; color:#16120E; background:#fff; }';
        var style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);
    }

    /* כשמוגדר פיקסל פרסום (common/track.js): שואלים אם מותר להפעיל מדידה של פלטפורמות פרסום. בלי אישור — לא נטען. */
    var MKT = 'sb_mkt_v1';
    function mktMode(){ return !!(window.SBMarketing && window.SBMarketing.configured()); }
    function mktChoice(){ try { return localStorage.getItem(MKT); } catch(e){ return null; } }
    function setMkt(v){
        try { localStorage.setItem(MKT, v); } catch(e){}
        if (v === 'yes' && window.SBMarketing) window.SBMarketing.on();
        ack();
    }
    window.SBConsentReset = function(){ try { localStorage.removeItem(MKT); localStorage.removeItem(KEY); } catch(e){} location.reload(); };
    function showMkt(){
        var bar = document.createElement('div');
        bar.id = 'cookie-bar';
        bar.setAttribute('role', 'region');
        bar.setAttribute('aria-label', 'הודעת עוגיות');
        bar.innerHTML =
            '<p>האתר שומר מידע טכני הכרחי. באישורך נפעיל גם מדידת מודעות של פלטפורמות פרסום. ' +
            '<a href="' + (window.PRIVACY_URL || 'privacy.html') + '">פרטים</a></p>' +
            '<span style="display:flex;gap:8px;flex:none"><button type="button" id="cookie-yes">אישור</button>' +
            '<button type="button" id="cookie-no" style="background:transparent;color:#fff;border-color:#fff">רק הכרחיות</button></span>';
        document.body.appendChild(bar);
        document.documentElement.classList.add('has-cookie-bar');
        document.getElementById('cookie-yes').addEventListener('click', function(){ setMkt('yes'); });
        document.getElementById('cookie-no').addEventListener('click', function(){ setMkt('no'); });
    }

    function show(){
        var bar = document.createElement('div');
        bar.id = 'cookie-bar';
        bar.setAttribute('role', 'region');
        bar.setAttribute('aria-label', 'הודעת עוגיות');
        bar.innerHTML =
            '<p>האתר שומר במכשיר רק מידע טכני הכרחי לתפעולו — בלי מעקב שיווקי או פרסומי. ' +
            'פרטים ב<a href="' + (window.PRIVACY_URL || 'privacy.html') + '">מדיניות הפרטיות</a>.</p>' +
            '<button type="button" id="cookie-ok">סגור</button>';
        document.body.appendChild(bar);
        document.documentElement.classList.add('has-cookie-bar');
        document.getElementById('cookie-ok').addEventListener('click', ack);
    }

    function init(){ injectStyles(); if (mktMode()) { if (!mktChoice()) showMkt(); } else if (!acked()) show(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
