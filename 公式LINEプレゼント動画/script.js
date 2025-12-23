document.addEventListener('DOMContentLoaded', () => {
    const accordions = document.querySelectorAll('.accordion-item');

    accordions.forEach(accordion => {
        const header = accordion.querySelector('.accordion-header');
        const content = accordion.querySelector('.accordion-content');

        // 初期ロード時に開いているアイテムの高さを設定
        if (accordion.classList.contains('is-open')) {
            content.style.maxHeight = content.scrollHeight + 'px';
        }

        header.addEventListener('click', () => {
            const isOpen = accordion.classList.contains('is-open');

            // 他のアコーディオンを閉じる（オプション：一つだけ開くようにする場合）
            // 今回はユーザーが複数開きたいかもしれないので、強制的に他を閉じる処理は入れないでおく
            // もし「一つ開いたら他は閉じる」要望があれば以下を有効化
            /*
            accordions.forEach(otherAccordion => {
                if (otherAccordion !== accordion && otherAccordion.classList.contains('is-open')) {
                    otherAccordion.classList.remove('is-open');
                    otherAccordion.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                    otherAccordion.querySelector('.accordion-content').style.maxHeight = null;
                }
            });
            */

            if (isOpen) {
                // 閉じる
                accordion.classList.remove('is-open');
                header.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
            } else {
                // 開く
                accordion.classList.add('is-open');
                header.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // ウィンドウリサイズ時に高さを再計算（開いているものだけ）
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            accordions.forEach(accordion => {
                if (accordion.classList.contains('is-open')) {
                    const content = accordion.querySelector('.accordion-content');
                    content.style.maxHeight = 'none'; // 一旦制限解除して高さを取得
                    const height = content.scrollHeight;
                    content.style.maxHeight = height + 'px';
                }
            });
        }, 100);
    });
});
