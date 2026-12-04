/**
 * 綿の揺籠 公式サイト JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. モバイルドロワーメニューの制御
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');

  if (hamburgerBtn && mobileNavDrawer && drawerOverlay) {
    const toggleMenu = () => {
      const isOpen = mobileNavDrawer.classList.contains('open');
      if (isOpen) {
        mobileNavDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileNavDrawer.classList.add('open');
        drawerOverlay.classList.add('open');
        hamburgerBtn.classList.add('active');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
      }
    };

    hamburgerBtn.addEventListener('click', toggleMenu);
    drawerOverlay.addEventListener('click', toggleMenu);

    // リンククリック時に閉じる
    mobileNavDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
        hamburgerBtn.classList.remove('active');
      });
    });
  }

  // 2. カレンダー機能（おかあさんの子へ: children.html）
  const calendarContainer = document.getElementById('calendarMount');
  if (calendarContainer) {
    let currentYear = 2026;
    let currentMonth = 11; // 11月

    const renderCalendar = (year, month) => {
      const monthNames = [
        '1月', '2月', '3月', '4月', '5月', '6月',
        '7月', '8月', '9月', '10月', '11月', '12月'
      ];

      // 月初日と月末日
      const firstDay = new Date(year, month - 1, 1).getDay();
      const lastDate = new Date(year, month, 0).getDate();

      // 第3土曜日の計算（「毎月第3土曜の19時よりゆりかごの集い」）
      let saturdayCount = 0;
      let thirdSaturday = null;
      for (let d = 1; d <= lastDate; d++) {
        const dayOfWeek = new Date(year, month - 1, d).getDay();
        if (dayOfWeek === 6) { // 土曜日
          saturdayCount++;
          if (saturdayCount === 3) {
            thirdSaturday = d;
            break;
          }
        }
      }

      let html = `
        <div class="calendar-header">
          <button type="button" class="calendar-nav-btn" id="calPrev">&lt; 先月</button>
          <div class="calendar-month-year">${year}年 ${monthNames[month - 1]}</div>
          <button type="button" class="calendar-nav-btn" id="calNext">翌月 &gt;</button>
        </div>
        <table class="calendar-table">
          <thead>
            <tr>
              <th style="color:#d95284;">日</th>
              <th>月</th>
              <th>火</th>
              <th>水</th>
              <th>木</th>
              <th>金</th>
              <th style="color:#8c4573;">土</th>
            </tr>
          </thead>
          <tbody>
      `;

      let day = 1;
      let rowHtml = '<tr>';

      // 1週目の空白
      for (let i = 0; i < firstDay; i++) {
        rowHtml += '<td></td>';
      }

      for (let i = firstDay; i < 7; i++) {
        if (day <= lastDate) {
          const isEvent = (day === thirdSaturday);
          rowHtml += `<td class="${isEvent ? 'event-day' : ''}">${day}</td>`;
          day++;
        }
      }
      rowHtml += '</tr>';
      html += rowHtml;

      // 2週目以降
      while (day <= lastDate) {
        rowHtml = '<tr>';
        for (let i = 0; i < 7; i++) {
          if (day <= lastDate) {
            const isEvent = (day === thirdSaturday);
            rowHtml += `<td class="${isEvent ? 'event-day' : ''}">${day}</td>`;
            day++;
          } else {
            rowHtml += '<td></td>';
          }
        }
        rowHtml += '</tr>';
        html += rowHtml;
      }

      html += `
          </tbody>
        </table>
      `;

      calendarContainer.innerHTML = html;

      document.getElementById('calPrev').addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 1) {
          currentMonth = 12;
          currentYear--;
        }
        renderCalendar(currentYear, currentMonth);
      });

      document.getElementById('calNext').addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 12) {
          currentMonth = 1;
          currentYear++;
        }
        renderCalendar(currentYear, currentMonth);
      });
    };

    renderCalendar(currentYear, currentMonth);
  }

  // 3. 入会フォーム（join.html）の切り替え
  const joinForm = document.getElementById('joinForm');
  const joinInputSection = document.getElementById('joinInputSection');
  const joinCompleteSection = document.getElementById('joinCompleteSection');

  if (joinForm && joinInputSection && joinCompleteSection) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // 入力バリデーションチェック
      const agree = document.getElementById('agreeJoin');
      if (agree && !agree.checked) {
        alert('個人情報保護方針への同意が必要です。');
        return;
      }
      joinInputSection.style.display = 'none';
      joinCompleteSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. お問い合わせフォーム（contact.html）の段階切り替え
  const contactForm = document.getElementById('contactForm');
  const contactStep1 = document.getElementById('contactStep1');
  const contactStep2 = document.getElementById('contactStep2');
  const contactStep3 = document.getElementById('contactStep3');

  if (contactForm && contactStep1 && contactStep2 && contactStep3) {
    // ステップ1 -> ステップ2（確認画面）
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value;
      const email = document.getElementById('contactEmail').value;
      const content = document.getElementById('contactContent').value;
      const agree = document.getElementById('contactAgree').checked;

      if (!agree) {
        alert('個人情報保護方針への同意が必要です。');
        return;
      }

      document.getElementById('confirmName').textContent = name;
      document.getElementById('confirmEmail').textContent = email;
      document.getElementById('confirmContent').textContent = content;

      contactStep1.style.display = 'none';
      contactStep2.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ステップ2 -> ステップ1（戻るボタンがある場合）
    const btnBackToInput = document.getElementById('btnBackToInput');
    if (btnBackToInput) {
      btnBackToInput.addEventListener('click', () => {
        contactStep2.style.display = 'none';
        contactStep1.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ステップ2 -> ステップ3（送信完了）
    const btnSendContact = document.getElementById('btnSendContact');
    if (btnSendContact) {
      btnSendContact.addEventListener('click', () => {
        contactStep2.style.display = 'none';
        contactStep3.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }
  // 5. お帰りなさいの文字アニメーション（左から右へ1文字ずつ表示）
  const animTitle = document.querySelector(".children-title-anim");
  if (animTitle) {
    const text = animTitle.textContent.trim();
    animTitle.innerHTML = "";
    text.split("").forEach((char, index) => {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.display = "inline-block";
      span.style.opacity = "0";
      span.style.transform = "translateX(-8px)";
      span.style.animation = `charAppear 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards ${index * 0.18}s`;
      animTitle.appendChild(span);
    });
  }

  // 6. TOP メインビジュアルのランダム表示＆4秒ごとのフェード切り替え（top01.mp4, top02.mp4, top01.png, top02.png）
  const topHeroMv = document.getElementById('topHeroMv');
  if (topHeroMv) {
    const mvMediaList = [
      { type: 'video', src: 'images/top01.mp4' },
      { type: 'video', src: 'images/top02.mp4' },
      { type: 'image', src: 'images/top01.png' },
      { type: 'image', src: 'images/top02.png' }
    ];

    // 表示順をランダムにシャッフル
    for (let i = mvMediaList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mvMediaList[i], mvMediaList[j]] = [mvMediaList[j], mvMediaList[i]];
    }

    topHeroMv.innerHTML = '';

    const mediaElements = mvMediaList.map((item, idx) => {
      let el;
      if (item.type === 'video') {
        el = document.createElement('video');
        el.src = item.src;
        el.autoplay = true;
        el.loop = true;
        el.muted = true;
        el.playsInline = true;
        el.setAttribute('autoplay', '');
        el.setAttribute('loop', '');
        el.setAttribute('muted', '');
        el.setAttribute('playsinline', '');
      } else {
        el = document.createElement('img');
        el.src = item.src;
        el.alt = '綿の揺籠 メインビジュアル';
      }
      if (idx === 0) {
        el.classList.add('is-active');
      }
      topHeroMv.appendChild(el);
      return el;
    });

    let currentIdx = 0;
    setInterval(() => {
      mediaElements[currentIdx].classList.remove('is-active');
      currentIdx = (currentIdx + 1) % mediaElements.length;
      const nextEl = mediaElements[currentIdx];
      if (nextEl.tagName === 'VIDEO') {
        nextEl.currentTime = 0;
        nextEl.play().catch(() => { });
      }
      nextEl.classList.add('is-active');
    }, 4000);
  }
});
