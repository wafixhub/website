(() => {
    const key = 'wafix:phone-notice:212783990186';
    try {
        if (sessionStorage.getItem(key)) return;
    } catch { /* Storage may be disabled. */ }

    const ar = document.documentElement.lang === 'ar';
    const notice = document.createElement('aside');
    notice.className = 'phone-notice';
    notice.setAttribute('aria-label', ar ? 'تغيير رقم الهاتف' : 'Phone number update');
    notice.innerHTML = `
        <style>
            .phone-notice {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 12px;
                padding: 10px 16px;
                background: linear-gradient(110deg, #073439, #0a2333);
                border-bottom: 1px solid #186052;
                color: #ecfffa;
                font-size: 14px;
                line-height: 1.7;
            }
            .phone-notice strong { color: #79f4c0; }
            .phone-notice a {
                display: inline-flex;
                align-items: center;
                gap: 7px;
                white-space: nowrap;
                color: #062921;
                background: #75efbb;
                padding: 4px 13px;
                border-radius: 20px;
                font: 700 14px/1.7 Arial, sans-serif;
                text-decoration: none;
            }
            .phone-notice a:hover { background: #a1ffda; }
            .phone-notice button {
                background: transparent;
                border: 0;
                color: inherit;
                cursor: pointer;
                font: 22px/36px Arial, sans-serif;
                width: 36px;
                flex: none;
                border-radius: 50%;
            }
            .phone-notice button:hover { background: #ffffff18; }
            @media (max-width: 900px) {
                .phone-notice { position: relative; flex-direction: column; gap: 6px;
                    text-align: center; padding: 10px 40px; font-size: 13px; }
                .phone-notice button { position: absolute; inset-inline-end: 3px; top: 4px; }
            }
        </style>
        <div>${ar
            ? '<strong>تغيّر رقم واتساب الرسمي.</strong> يرجى حفظ رقمنا الجديد <strong dir="ltr" style="white-space:nowrap">+212 783 990 186</strong> للتواصل والدعم الفني بدلًا من <bdi dir="ltr" style="white-space:nowrap">+212 766 283 912</bdi>.'
            : '<strong>Our official WhatsApp number has changed.</strong> Please save <strong style="white-space:nowrap">+212 783 990 186</strong> instead of <span style="white-space:nowrap">+212 766 283 912</span> for inquiries and technical support.'}
        </div>
        <a href="https://wa.me/212783990186" target="_blank" rel="noopener">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fill="none" stroke="currentColor" stroke-width="1.9" d="M3.5 17A10 10 0 1 1 7 20.5L2 22Z"/>
                <path d="M8 6.5h1l1.5 3.4-1.2 1.5a9 9 0 0 0 3.8 3.5l1.4-1.7 3.3 1.6c0 2-1.3 3-3.2 2.8-4-.6-8.3-5-8.3-8.4 0-1.1.7-2.3 1.7-2.7Z"/>
            </svg>
            ${ar ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        </a>
        <button type="button" aria-label="${ar ? 'إغلاق الإشعار' : 'Dismiss notice'}">×</button>`;
    notice.querySelector('button').addEventListener('click', () => {
        notice.remove();
        try { sessionStorage.setItem(key, '1'); } catch { /* Dismiss on this page only. */ }
    });
    document.currentScript.after(notice);
})();
