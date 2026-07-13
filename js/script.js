$(function () {

    // 네비게이션
    $('.headerwrap .nav .sub-menu').each(function () {
        const $menu = $(this);
        const $span = $menu.children('span');
        const $ul = $menu.children('ul');

        if ($ul.length === 0) return;

        let closeTimer = null;

        const open = () => {
            if (closeTimer) clearTimeout(closeTimer);
            $('.headerwrap .nav .sub-menu.is-open').not($menu).removeClass('is-open');

            $menu.addClass('is-open');
        };

        const scheduleClose = () => {
            if (closeTimer) clearTimeout(closeTimer);
            closeTimer = setTimeout(() => {
                $menu.removeClass('is-open');
            }, 120);
        };

        $span.on('mouseenter', open);

        $ul.on('mouseenter', function () {
            if ($menu.hasClass('is-open')) open();
        });

        $span.on('mouseleave', scheduleClose);
        $ul.on('mouseleave', scheduleClose);
    });

    // 배너
    const swiper = new Swiper('#visual', {
        loop: true,
        speed: 800,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // content
    (function () {
        const headerH = 60;
        const PEEK = 180;
        const LOCK_MS = 700;

        const $bagel = $('.bagel');
        if ($bagel.length === 0) {
            console.log('[snap] .bagel not found');
            return;
        }

        let lock = false;

        const getBagelTop = () => Math.round($bagel.offset().top - headerH - 80);

        const snapTo = (y) => {
            lock = true;
            window.scrollTo({ top: y, behavior: 'smooth' });
            setTimeout(() => (lock = false), LOCK_MS);
        };

        document.addEventListener('wheel', (e) => {
            const y = Math.round(window.scrollY);
            const bagelTop = getBagelTop();

            console.log('[snap]', { y, bagelTop, deltaY: e.deltaY, cancelable: e.cancelable, lock });

            if (lock) {
                if (e.cancelable) e.preventDefault();
                return;
            }

            if (e.deltaY > 0 && y < bagelTop) {
                if (e.cancelable) e.preventDefault();

                if (y < PEEK) snapTo(PEEK);
                else snapTo(bagelTop);

                return;
            }

            if (e.deltaY < 0 && y <= bagelTop) {
                if (e.cancelable) e.preventDefault();

                if (y > PEEK) snapTo(PEEK);
                else snapTo(0);

                return;
            }

        }, { passive: false });
    })();


    (() => {
        const els = document.querySelectorAll('.reveal');

        const showIO = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('is-show');
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -12% 0px'
        });

        const hideIO = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) entry.target.classList.remove('is-show');
            });
        }, {
            threshold: 0.01,
            rootMargin: '0px 0px 12% 0px'
        });

        els.forEach(el => {
            showIO.observe(el);
            hideIO.observe(el);
        });
    })();

    // bagel/cream 무한 마키
    (function () {
        function initMarquee(areaSelector, wrapSelector, speedPxPerSec) {
            const area = document.querySelector(areaSelector);
            const wrap = document.querySelector(wrapSelector);
            if (!area || !wrap) return;

            if (wrap.classList.contains('marquee')) return;

            wrap.classList.add('marquee');

            const group1 = document.createElement('div');
            group1.className = 'marquee-group';
            group1.appendChild(area);

            const group2 = group1.cloneNode(true);

            const track = document.createElement('div');
            track.className = 'marquee-track';
            track.appendChild(group1);
            track.appendChild(group2);

            wrap.innerHTML = '';
            wrap.appendChild(track);

            function update() {
                const distance = group1.scrollWidth;
                const duration = distance / speedPxPerSec; 

                track.style.setProperty('--marquee-distance', `${distance}px`);
                track.style.setProperty('--marquee-duration', `${duration}s`);
            }

            update();
            window.addEventListener('resize', () => {
                update();
            });
        }

        initMarquee('.bagelwrap .bagelarea', '.bagelwrap', 80);
        initMarquee('.creamwrap .creamarea', '.creamwrap', 80);
    })();

    const cursor = document.querySelector(".cursor-click");

    // 마우스 따라다니기
    document.addEventListener("mousemove", (e) => {
        cursor.style.top = e.clientY + "px";
        cursor.style.left = e.clientX + "px";
    });

    // 컨텐츠 안 a 태그 hover
    document.querySelectorAll("#content a").forEach(link => {

        link.addEventListener("mouseenter", () => {
            cursor.classList.add("show");
        });

        link.addEventListener("mouseleave", () => {
            cursor.classList.remove("show");
        });

    });

});