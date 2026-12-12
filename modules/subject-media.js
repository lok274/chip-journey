(() => {
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function diagram(topic, visual) {
    if (!visual || !Array.isArray(visual.labels) || !visual.caption) return null;
    const figure = element('figure', null, 'subject-concept-figure');
    const heading = element('p', '睇圖理解關係', 'subject-concept-heading');
    const graphic = element('div', null, `subject-concept-diagram subject-diagram-${visual.kind}`);
    const labels = visual.labels;
    const maxValue = visual.kind === 'bars' ? Math.max(1, ...(visual.values || [])) : 1;
    const describedLabels = visual.kind === 'bars'
      ? labels.map((label, index) => `${label} ${visual.values?.[index]?.toLocaleString('zh-HK') || 0}${visual.unit || ''}`)
      : labels;
    const alt = `${topic}：${describedLabels.join('、')}。${visual.caption}`;
    graphic.setAttribute('role', 'img');
    graphic.setAttribute('aria-label', alt);
    for (const [index, label] of labels.entries()) {
      const node = element('span', label, 'subject-diagram-node');
      node.setAttribute('aria-hidden', 'true');
      node.dataset.step = `${index + 1}.`;
      if (visual.kind === 'bars' && Number.isFinite(visual.values?.[index])) {
        const value = visual.values[index];
        const meter = element('span', null, 'subject-diagram-bar');
        meter.style.setProperty('--bar-size', `${value / maxValue * 100}%`);
        const amount = element('span', `${value.toLocaleString('zh-HK')}${visual.unit || ''}`, 'subject-diagram-value');
        node.append(meter, amount);
      }
      graphic.append(node);
    }
    const caption = element('figcaption', null, 'subject-concept-caption');
    caption.append(element('strong', '讀圖重點：'), document.createTextNode(visual.caption));
    figure.append(heading, graphic, caption);
    return figure;
  }

  function youtubeId(raw) {
    try {
      const url = new URL(raw);
      if (url.hostname === 'youtu.be') return /^[\w-]{11}$/.test(url.pathname.slice(1)) ? url.pathname.slice(1) : null;
      if (['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(url.hostname)) {
        const id = url.pathname === '/watch' ? url.searchParams.get('v') : url.pathname.match(/^\/(?:embed|shorts)\/([\w-]{11})$/)?.[1];
        return /^[\w-]{11}$/.test(id || '') ? id : null;
      }
    } catch { /* invalid source remains available as a link */ }
    return null;
  }

  const active = new Set();
  function stopAll(activePanel) {
    for (const entry of active) {
      if (activePanel?.contains(entry.container)) continue;
      entry.player.pause?.();
      entry.player.remove();
      entry.button.hidden = false;
      active.delete(entry);
    }
  }
  document.addEventListener('reading-viewchange', event => stopAll(event.detail.element));
  window.addEventListener('pagehide', () => stopAll());

  function video(record, visual) {
    if (!record) return null;
    const section = element('section', null, 'subject-video');
    section.setAttribute('aria-label', '觀看影片');
    section.append(element('h4', '影片：睇到概念點樣運作'));
    section.append(element('p', record.focus, 'subject-video-focus'));
    const metadata = element('p', `${record.publisher} · ${record.language}${record.duration ? ` · ${record.duration}` : ''}${record.verifiedOn ? ` · ${record.verifiedOn} 核對` : ''}`, 'subject-video-meta');
    section.append(metadata);
    if (record.guide) {
      const guide = element('p', null, 'subject-video-guide');
      guide.append(element('strong', '繁體中文導讀：'), document.createTextNode(record.guide));
      section.append(guide);
    }
    const before = element('p', null, 'subject-video-question');
    before.append(element('strong', '觀看前想一想：'), document.createTextNode(record.before));
    section.append(before);
    const stage = element('div', null, 'subject-video-stage');
    const play = element('button', null, 'subject-video-play');
    play.type = 'button';
    play.setAttribute('aria-label', `播放影片：${record.title}`);
    if (record.poster) {
      play.classList.add('has-poster');
      const poster = element('img', null, 'subject-video-poster');
      poster.src = record.poster;
      poster.width = 1280;
      poster.height = 720;
      poster.loading = 'lazy';
      poster.alt = '';
      poster.decoding = 'async';
      play.append(poster);
    }
    play.append(element('span', '▶', 'subject-video-play-icon'), element('span', record.title));
    if (!record.poster && visual?.labels?.length) {
      const cover = element('span', null, 'subject-video-cover');
      cover.setAttribute('aria-hidden', 'true');
      for (const label of visual.labels.slice(0, 3)) cover.append(element('span', label));
      play.append(cover);
    }
    stage.append(play);
    section.append(stage);
    const source = element('p', null, 'subject-video-source');
    const anchor = element('a', record.type === 'local' ? '開啟原創影片檔' : '在原網站開啟影片', 'subject-video-link');
    anchor.href = record.url || record.src;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    source.append(anchor);
    if (record.sourcePage) {
      const publisherPage = element('a', '查看發布者教材頁', 'subject-video-link');
      publisherPage.href = record.sourcePage;
      publisherPage.target = '_blank';
      publisherPage.rel = 'noopener noreferrer';
      source.append(document.createTextNode(' · '), publisherPage);
    }
    if (record.captionsLabel) source.append(document.createTextNode(` · ${record.captionsLabel}`));
    section.append(source);
    const after = element('p', null, 'subject-video-after');
    after.append(element('strong', '觀看後想一想：'), document.createTextNode(record.after));
    section.append(after);
    if (record.transcript) {
      const transcript = element('details', null, 'subject-video-transcript');
      transcript.append(element('summary', '閱讀影片文字稿'));
      transcript.append(element('p', record.transcript));
      section.append(transcript);
    }
    play.addEventListener('click', () => {
      let player;
      if (record.type === 'local') {
        player = document.createElement('video');
        player.controls = true;
        player.preload = 'none';
        player.playsInline = true;
        player.autoplay = true;
        player.width = 960;
        player.height = 540;
        player.poster = record.poster || '';
        const sourceNode = document.createElement('source');
        sourceNode.src = record.src;
        sourceNode.type = 'video/mp4';
        player.append(sourceNode);
        if (record.captions) {
          const track = document.createElement('track');
          track.kind = 'captions';
          track.label = '繁體中文字幕';
          track.srclang = 'zh-Hant';
          track.src = record.captions;
          track.default = !record.burnedCaptions;
          player.append(track);
        }
      } else {
        const id = youtubeId(record.url);
        if (!id) { anchor.click(); return; }
        player = document.createElement('iframe');
        const startValue = new URL(record.url).searchParams.get('t') || new URL(record.url).searchParams.get('start');
        const startSeconds = /^\d+s?$/.test(startValue || '') ? Number.parseInt(startValue, 10) : 0;
        player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&cc_load_policy=1${startSeconds ? `&start=${startSeconds}` : ''}`;
        player.title = record.title;
        player.width = '960';
        player.height = '540';
        player.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
        player.allowFullscreen = true;
        player.referrerPolicy = 'strict-origin-when-cross-origin';
      }
      player.className = 'subject-video-player';
      play.hidden = true;
      stage.append(player);
      active.add({container:section, player, button:play});
      if (record.type === 'local') player.play().catch(() => {});
      player.focus?.();
    });
    return section;
  }

  function videoFor(industryId, level, subjectIndex) {
    const key = `${industryId}:${level}:${subjectIndex}`;
    const added = window.SubjectVideosByLesson?.[key];
    if (added) return added;
    const existing = window.SubjectVideos?.[industryId];
    return existing?.level === level && existing.subjectIndex === subjectIndex ? existing : null;
  }

  window.SubjectMedia = {diagram, video, videoFor};
})();
