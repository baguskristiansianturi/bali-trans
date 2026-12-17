(() => {
      const shareButton = document.querySelector('[data-share-article]');
      const copyButton = document.querySelector('[data-copy-article]');
      const feedback = document.querySelector('.bt-share-feedback');
      const articleTitle = document.querySelector('h1')?.textContent?.trim() || document.title;
      const shareData = { title: articleTitle, text: articleTitle, url: window.location.href };
      shareButton?.addEventListener('click', async () => {
        if (navigator.share) {
          try { await navigator.share(shareData); }
          catch (error) { if (error.name !== 'AbortError' && feedback) feedback.textContent = 'Artikel belum berhasil dibagikan.'; }
        } else {
          try { await navigator.clipboard.writeText(window.location.href); if (feedback) feedback.textContent = 'Tautan artikel berhasil disalin.'; }
          catch { if (feedback) feedback.textContent = 'Silakan salin alamat halaman dari bilah alamat browser.'; }
        }
      });
      copyButton?.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(window.location.href); if (feedback) feedback.textContent = 'Tautan artikel berhasil disalin.'; }
        catch { if (feedback) feedback.textContent = 'Silakan salin alamat halaman dari bilah alamat browser.'; }
      });
      const whatsapp = document.querySelector('.bt-share-whatsapp');
      if (whatsapp) whatsapp.href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(articleTitle + ' ' + window.location.href);
      const toc = document.querySelector('.bt-editorial-toc');
      if (toc) {
        const tocLinks = [...toc.querySelectorAll('a[href*="/blog/template/preview/#"]')];
        const tocSections = tocLinks.map(link => document.getElementById(new URL(link.href, window.location.href).hash.slice(1))).filter(Boolean);
        const setActiveToc = id => {
          tocLinks.forEach(link => {
            const active = link.hash === '#' + id;
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        };
        tocLinks.forEach(link => link.addEventListener('click', () => setActiveToc(link.hash.slice(1))));
        if ('IntersectionObserver' in window) {
          const tocObserver = new IntersectionObserver(entries => {
            const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
            if (visible) setActiveToc(visible.target.id);
          }, { rootMargin: '-15% 0px -70% 0px', threshold: [0, .15, .35, .6] });
          tocSections.forEach(section => tocObserver.observe(section));
        }
        if (window.location.hash && tocSections.some(section => '#' + section.id === window.location.hash)) {
          setActiveToc(window.location.hash.slice(1));
        } else if (tocSections[0]) setActiveToc(tocSections[0].id);
      }
      const published = document.querySelector('.bt-article-published time');
      const authorDate = document.querySelector('.bt-author-date');
      const modifiedDate = document.querySelector('meta[property="article:modified_time"]')?.content;
      if (published && authorDate && modifiedDate) {
        const publishedDate = new Date(published.dateTime);
        const updatedDate = new Date(modifiedDate);
        if (!Number.isNaN(updatedDate.getTime()) && updatedDate > publishedDate) {
          authorDate.dateTime = modifiedDate.slice(0, 10);
          authorDate.textContent = 'Terakhir diperbarui ' + new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(updatedDate);
        }
      }
    })();
