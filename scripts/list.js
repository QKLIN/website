/* ============================================================
   文档列表脚本
   目录页共用：读取 #doc-list 的 data-* 属性并渲染文档列表
   ============================================================ */

(function () {
    'use strict';

    function formatDate(iso) {
        if (!iso) return '';
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '';
        return d.getFullYear() + '.' +
            ('0' + (d.getMonth() + 1)).slice(-2) + '.' +
            ('0' + d.getDate()).slice(-2);
    }

    function buildItem(doc, index, showAuthor) {
        var li = document.createElement('li');
        li.className = 'doc-item';

        var a = document.createElement('a');
        a.href = 'view.html?id=' + encodeURIComponent(doc.id);

        var no = document.createElement('span');
        no.className = 'doc-no';
        no.textContent = ('0' + (index + 1)).slice(-2);

        var title = document.createElement('span');
        title.className = 'doc-title';
        title.textContent = doc.title;

        var meta = document.createElement('span');
        meta.className = 'doc-meta';
        if (showAuthor && doc.author) {
            meta.className += ' doc-author';
            meta.textContent = doc.author;
        } else {
            meta.className += ' doc-date';
            meta.textContent = formatDate(doc.createdAt);
        }

        var arrow = document.createElement('span');
        arrow.className = 'doc-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '→';

        a.appendChild(no);
        a.appendChild(title);
        a.appendChild(meta);
        a.appendChild(arrow);
        li.appendChild(a);
        return li;
    }

    function init() {
        var listEl = document.getElementById('doc-list');
        if (!listEl) return;

        var category = listEl.getAttribute('data-category');
        var emptyText = listEl.getAttribute('data-empty') || '暂无内容';
        var showAuthor = listEl.getAttribute('data-show-author') === 'true';

        var countEl = document.getElementById('doc-count');
        var countUnit = countEl ? (countEl.getAttribute('data-unit') || '篇') : '篇';

        var docs = SiteDocs.getDocsByCategory(category).slice().sort(function (a, b) {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        if (countEl) {
            countEl.textContent = '共 ' + docs.length + ' ' + countUnit;
        }

        if (!docs.length) {
            var empty = document.createElement('li');
            empty.className = 'doc-empty';
            empty.textContent = emptyText;
            listEl.appendChild(empty);
            return;
        }

        var frag = document.createDocumentFragment();
        for (var i = 0; i < docs.length; i++) {
            frag.appendChild(buildItem(docs[i], i, showAuthor));
        }
        listEl.appendChild(frag);
    }

    SiteDocs.ready(init);
})();
