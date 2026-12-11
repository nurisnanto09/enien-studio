/**
 * ENIEN STUDIO — Google Apps Script Backend (CMS API)
 * Database: Google Sheets (Sheet "Articles" & "Projects")
 * Media: Google Drive (Folder "Enien Studio Media")
 *
 * Cara Deploy:
 * 1. Buka Google Sheets baru -> Extensions -> Apps Script.
 * 2. Tempel seluruh kode ini ke Code.gs dan simpan.
 * 3. Klik Deploy -> New deployment -> pilih "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Salin URL Web App (/exec) lalu tempel di admin.html -> Pengaturan
 *    dan ke variabel DEFAULT_GAS_URL di file enien-cms.js.
 */

const DEFAULT_ADMIN_PASSWORD = 'admin123';
const MEDIA_FOLDER_NAME = 'Enien Studio Media';

const ARTICLE_HEADERS = [
  'id', 'featured', 'category', 'categoryLabel', 'level', 'readTime',
  'tools', 'date', 'title', 'excerpt', 'intro', 'visualHtml', 'steps_json', 'updatedAt', 'content'
];

const PROJECT_HEADERS = [
  'id', 'title', 'shortTitle', 'client', 'category', 'categoryLabel',
  'tags_json', 'tools', 'year', 'likes', 'views', 'featuredRank',
  'image', 'extraImage', 'desc', 'headline', 'highlights_json', 'palette_json', 'updatedAt', 'blocks_json'
];

const ORDER_HEADERS = [
  'id', 'clientName', 'brandName', 'contact', 'serviceId', 'serviceName',
  'price', 'channel', 'status', 'note', 'createdAt', 'updatedAt'
];

const VISIT_HEADERS = [
  'id', 'type', 'targetId', 'targetTitle', 'page', 'visitedAt'
];

function getVisitStats_() {
  const sheet = getOrCreateSheet_('Visits', VISIT_HEADERS);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { totalVisits: 0, todayVisits: 0, articleReads: 0, topArticles: [] };
  const rows = sheet.getRange(2, 1, lastRow - 1, VISIT_HEADERS.length).getValues();
  const todayStr = new Date().toISOString().slice(0, 10);
  let totalVisits = 0;
  let todayVisits = 0;
  let articleReads = 0;
  const artMap = {};
  rows.forEach(r => {
    const type = String(r[1] || 'page');
    const targetId = String(r[2] || '');
    const targetTitle = String(r[3] || '');
    const visitedAt = String(r[5] || '');
    if (type === 'article') {
      articleReads++;
      if (targetId) {
        if (!artMap[targetId]) artMap[targetId] = { id: targetId, title: targetTitle || targetId, reads: 0 };
        artMap[targetId].reads++;
      }
    } else {
      totalVisits++;
      if (visitedAt.slice(0, 10) === todayStr) todayVisits++;
    }
  });
  const topArticles = Object.keys(artMap).map(k => artMap[k]).sort((a, b) => b.reads - a.reads).slice(0, 5);
  const readsByArticle = {};
  Object.keys(artMap).forEach(k => { readsByArticle[k] = artMap[k].reads; });
  return { totalVisits, todayVisits, articleReads, topArticles, readsByArticle };
}

function getAdminPassword_() {
  const props = PropertiesService.getScriptProperties();
  return props.getProperty('ADMIN_PASSWORD') || DEFAULT_ADMIN_PASSWORD;
}

function jsonOutput_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  } else if (sheet.getLastColumn() < headers.length) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return sheet;
}

function safeJsonParse_(val, fallback) {
  if (typeof val !== 'string' || !val.trim()) return fallback;
  try {
    return JSON.parse(val);
  } catch (err) {
    return fallback;
  }
}

function readArticles_() {
  const sheet = getOrCreateSheet_('Articles', ARTICLE_HEADERS);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, ARTICLE_HEADERS.length).getValues();
  return rows
    .filter(r => String(r[0] || '').trim() !== '')
    .map(r => ({
      id: String(r[0]),
      featured: r[1] === true || String(r[1]).toLowerCase() === 'true',
      category: String(r[2] || 'efek-teks'),
      categoryLabel: String(r[3] || 'Efek Teks'),
      level: String(r[4] || 'Pemula'),
      readTime: String(r[5] || '4 menit baca'),
      tools: String(r[6] || ''),
      date: String(r[7] || ''),
      title: String(r[8] || ''),
      excerpt: String(r[9] || ''),
      intro: String(r[10] || ''),
      visualHtml: String(r[11] || ''),
      steps: safeJsonParse_(r[12], []),
      updatedAt: String(r[13] || ''),
      content: String(r[14] || '')
    }));
}

function readProjects_() {
  const sheet = getOrCreateSheet_('Projects', PROJECT_HEADERS);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, PROJECT_HEADERS.length).getValues();
  return rows
    .filter(r => String(r[0] || '').trim() !== '')
    .map(r => ({
      id: String(r[0]),
      title: String(r[1] || ''),
      shortTitle: String(r[2] || ''),
      client: String(r[3] || ''),
      category: String(r[4] || 'branding'),
      categoryLabel: String(r[5] || 'Branding'),
      tags: safeJsonParse_(r[6], []),
      tools: String(r[7] || ''),
      year: Number(r[8]) || new Date().getFullYear(),
      likes: Number(r[9]) || 0,
      views: Number(r[10]) || 0,
      featuredRank: Number(r[11]) || 99,
      image: String(r[12] || ''),
      extraImage: String(r[13] || ''),
      desc: String(r[14] || ''),
      headline: String(r[15] || ''),
      highlights: safeJsonParse_(r[16], []),
      palette: safeJsonParse_(r[17], []),
      updatedAt: String(r[18] || ''),
      blocks: safeJsonParse_(r[19], [])
    }));
}

function readOrders_() {
  const sheet = getOrCreateSheet_('Orders', ORDER_HEADERS);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, ORDER_HEADERS.length).getValues();
  return rows
    .filter(r => String(r[0] || '').trim() !== '')
    .map(r => ({
      id: String(r[0]),
      clientName: String(r[1] || ''),
      brandName: String(r[2] || ''),
      contact: String(r[3] || ''),
      serviceId: String(r[4] || ''),
      serviceName: String(r[5] || ''),
      price: String(r[6] || ''),
      channel: String(r[7] || 'WhatsApp'),
      status: String(r[8] || 'baru'),
      note: String(r[9] || ''),
      createdAt: String(r[10] || ''),
      updatedAt: String(r[11] || '')
    }))
    .reverse();
}

function orderToRow_(item) {
  const now = new Date().toISOString();
  return [
    String(item.id || ('ORD-' + Date.now())),
    String(item.clientName || ''),
    String(item.brandName || ''),
    String(item.contact || ''),
    String(item.serviceId || ''),
    String(item.serviceName || ''),
    String(item.price || ''),
    String(item.channel || 'WhatsApp'),
    String(item.status || 'baru'),
    String(item.note || ''),
    String(item.createdAt || now),
    now
  ];
}

function articleToRow_(item) {
  return [
    String(item.id || '').trim(),
    Boolean(item.featured),
    String(item.category || 'efek-teks'),
    String(item.categoryLabel || 'Efek Teks'),
    String(item.level || 'Pemula'),
    String(item.readTime || '4 menit baca'),
    String(item.tools || ''),
    String(item.date || ''),
    String(item.title || ''),
    String(item.excerpt || ''),
    String(item.intro || ''),
    String(item.visualHtml || ''),
    JSON.stringify(Array.isArray(item.steps) ? item.steps : []),
    new Date().toISOString(),
    String(item.content || '')
  ];
}

function projectToRow_(item) {
  return [
    String(item.id || '').trim(),
    String(item.title || ''),
    String(item.shortTitle || ''),
    String(item.client || ''),
    String(item.category || 'branding'),
    String(item.categoryLabel || 'Branding'),
    JSON.stringify(Array.isArray(item.tags) ? item.tags : []),
    String(item.tools || ''),
    Number(item.year) || new Date().getFullYear(),
    Number(item.likes) || 0,
    Number(item.views) || 0,
    Number(item.featuredRank) || 99,
    String(item.image || ''),
    String(item.extraImage || ''),
    String(item.desc || ''),
    String(item.headline || ''),
    JSON.stringify(Array.isArray(item.highlights) ? item.highlights : []),
    JSON.stringify(Array.isArray(item.palette) ? item.palette : []),
    new Date().toISOString(),
    JSON.stringify(Array.isArray(item.blocks) ? item.blocks : [])
  ];
}

function findRowIndexById_(sheet, id) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2 || !id) return -1;
  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).trim() === String(id).trim()) {
      return i + 2;
    }
  }
  return -1;
}

function upsertRow_(sheet, headers, rowValues, lookupId) {
  const rowIndex = findRowIndexById_(sheet, lookupId || rowValues[0]);
  if (rowIndex > 0) {
    sheet.getRange(rowIndex, 1, 1, headers.length).setValues([rowValues]);
    return 'updated';
  } else {
    sheet.appendRow(rowValues);
    return 'created';
  }
}

function deleteRowById_(sheet, id) {
  const rowIndex = findRowIndexById_(sheet, id);
  if (rowIndex > 0) {
    sheet.deleteRow(rowIndex);
    return true;
  }
  return false;
}

function getOrCreateMediaFolder_() {
  const folders = DriveApp.getFoldersByName(MEDIA_FOLDER_NAME);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(MEDIA_FOLDER_NAME);
}

function formatDriveFile_(file) {
  const fileId = file.getId();
  const mimeType = String(file.getMimeType() || 'application/octet-stream');
  let kind = 'file';
  if (mimeType.indexOf('image/') === 0) kind = 'image';
  else if (mimeType.indexOf('video/') === 0) kind = 'video';
  else if (mimeType.indexOf('audio/') === 0) kind = 'audio';

  const imageUrl = 'https://lh3.googleusercontent.com/d/' + fileId;
  const embedUrl = 'https://drive.google.com/file/d/' + fileId + '/preview';
  const downloadUrl = 'https://drive.google.com/uc?export=download&id=' + fileId;
  const viewUrl = 'https://drive.google.com/file/d/' + fileId + '/view';

  return {
    fileId: fileId,
    name: file.getName(),
    mimeType: mimeType,
    size: file.getSize(),
    kind: kind,
    createdAt: file.getDateCreated() ? file.getDateCreated().toISOString() : '',
    url: kind === 'image' ? imageUrl : embedUrl,
    imageUrl: imageUrl,
    embedUrl: embedUrl,
    downloadUrl: downloadUrl,
    viewUrl: viewUrl
  };
}

function uploadMediaToDrive_(fileName, mimeType, base64Data) {
  const folder = getOrCreateMediaFolder_();
  const cleanBase64 = String(base64Data || '').replace(/^data:[^;]+;base64,/, '');
  const bytes = Utilities.base64Decode(cleanBase64);
  const blob = Utilities.newBlob(
    bytes,
    mimeType || 'application/octet-stream',
    fileName || ('enien-' + Date.now())
  );
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return formatDriveFile_(file);
}

function listMediaFromDrive_() {
  const folder = getOrCreateMediaFolder_();
  const files = folder.getFiles();
  const items = [];
  while (files.hasNext()) {
    const f = files.next();
    if (!f.isTrashed()) {
      items.push(formatDriveFile_(f));
    }
  }
  items.sort(function (a, b) {
    return String(b.createdAt).localeCompare(String(a.createdAt));
  });
  return items;
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = params.action || '';
    if (action === 'ping') {
      return jsonOutput_({ ok: true, status: 'ready', timestamp: new Date().toISOString() });
    }

    const type = params.type || 'all';
    const result = { ok: true };

    if (type === 'all' || type === 'articles') {
      result.articles = readArticles_();
    }
    if (type === 'all' || type === 'projects') {
      result.projects = readProjects_();
    }
    return jsonOutput_(result);
  } catch (err) {
    return jsonOutput_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const body = JSON.parse(raw);
    const action = body && body.action;

    if (action === 'getVisitStats') {
      return jsonOutput_({ ok: true, stats: getVisitStats_() });
    }

    // Public visit & article read tracking (no admin password required)
    if (action === 'trackVisit') {
      const sheet = getOrCreateSheet_('Visits', VISIT_HEADERS);
      sheet.appendRow([
        'VIS-' + Date.now(),
        String(body.type || 'page'),
        String(body.targetId || ''),
        String(body.targetTitle || ''),
        String(body.page || ''),
        new Date().toISOString()
      ]);
      return jsonOutput_({ ok: true });
    }

    // Public order submission from Katalog (no admin password required)
    if (action === 'submitOrder') {
      const item = body.item || {};
      if (!item.serviceName && !item.clientName) {
        return jsonOutput_({ ok: false, error: 'Data pesanan belum lengkap.' });
      }
      const order = {
        id: item.id || ('ORD-' + Date.now()),
        clientName: item.clientName || '-',
        brandName: item.brandName || '-',
        contact: item.contact || '',
        serviceId: item.serviceId || '',
        serviceName: item.serviceName || '-',
        price: item.price || '',
        channel: item.channel || 'WhatsApp',
        status: 'baru',
        note: item.note || '',
        createdAt: item.createdAt || new Date().toISOString()
      };
      const sheet = getOrCreateSheet_('Orders', ORDER_HEADERS);
      upsertRow_(sheet, ORDER_HEADERS, orderToRow_(order), order.id);
      return jsonOutput_({ ok: true, id: order.id });
    }

    if (!body || body.password !== getAdminPassword_()) {
      return jsonOutput_({ ok: false, error: 'Password admin tidak valid.' });
    }

    if (action === 'login') {
      return jsonOutput_({ ok: true, message: 'Autentikasi berhasil.' });
    }

    if (action === 'listOrders') {
      return jsonOutput_({ ok: true, orders: readOrders_() });
    }

    if (action === 'upsertOrder') {
      const item = body.item;
      if (!item || !item.id) {
        return jsonOutput_({ ok: false, error: 'ID pesanan wajib diisi.' });
      }
      const sheet = getOrCreateSheet_('Orders', ORDER_HEADERS);
      const mode = upsertRow_(sheet, ORDER_HEADERS, orderToRow_(item), body.originalId || item.id);
      return jsonOutput_({ ok: true, mode: mode, orders: readOrders_() });
    }

    if (action === 'deleteOrder') {
      const sheet = getOrCreateSheet_('Orders', ORDER_HEADERS);
      const deleted = deleteRowById_(sheet, body.id);
      return jsonOutput_({ ok: true, deleted: deleted, orders: readOrders_() });
    }

    if (action === 'upsertArticle') {
      const item = body.item;
      if (!item || !item.id || !item.title) {
        return jsonOutput_({ ok: false, error: 'ID dan judul artikel wajib diisi.' });
      }
      const sheet = getOrCreateSheet_('Articles', ARTICLE_HEADERS);
      const mode = upsertRow_(sheet, ARTICLE_HEADERS, articleToRow_(item), body.originalId || item.id);
      return jsonOutput_({ ok: true, mode: mode, articles: readArticles_() });
    }

    if (action === 'deleteArticle') {
      const sheet = getOrCreateSheet_('Articles', ARTICLE_HEADERS);
      const deleted = deleteRowById_(sheet, body.id);
      return jsonOutput_({ ok: true, deleted: deleted, articles: readArticles_() });
    }

    if (action === 'upsertProject') {
      const item = body.item;
      if (!item || !item.id || !item.title) {
        return jsonOutput_({ ok: false, error: 'ID dan judul proyek wajib diisi.' });
      }
      const sheet = getOrCreateSheet_('Projects', PROJECT_HEADERS);
      const mode = upsertRow_(sheet, PROJECT_HEADERS, projectToRow_(item), body.originalId || item.id);
      return jsonOutput_({ ok: true, mode: mode, projects: readProjects_() });
    }

    if (action === 'deleteProject') {
      const sheet = getOrCreateSheet_('Projects', PROJECT_HEADERS);
      const deleted = deleteRowById_(sheet, body.id);
      return jsonOutput_({ ok: true, deleted: deleted, projects: readProjects_() });
    }

    if (action === 'seedDefaults') {
      const overwrite = Boolean(body.overwrite);
      const articles = Array.isArray(body.articles) ? body.articles : [];
      const projects = Array.isArray(body.projects) ? body.projects : [];

      const aSheet = getOrCreateSheet_('Articles', ARTICLE_HEADERS);
      articles.forEach(a => {
        if (overwrite || findRowIndexById_(aSheet, a.id) < 0) {
          upsertRow_(aSheet, ARTICLE_HEADERS, articleToRow_(a), a.id);
        }
      });

      const pSheet = getOrCreateSheet_('Projects', PROJECT_HEADERS);
      projects.forEach(p => {
        if (overwrite || findRowIndexById_(pSheet, p.id) < 0) {
          upsertRow_(pSheet, PROJECT_HEADERS, projectToRow_(p), p.id);
        }
      });

      return jsonOutput_({
        ok: true,
        articles: readArticles_(),
        projects: readProjects_()
      });
    }

    if (action === 'uploadImage' || action === 'uploadMedia') {
      const uploaded = uploadMediaToDrive_(body.fileName, body.mimeType, body.base64Data);
      return jsonOutput_(Object.assign({ ok: true }, uploaded));
    }

    if (action === 'listMedia') {
      return jsonOutput_({ ok: true, media: listMediaFromDrive_() });
    }

    if (action === 'deleteMedia') {
      const fid = String(body.fileId || '').trim();
      if (!fid) return jsonOutput_({ ok: false, error: 'fileId wajib diisi.' });
      DriveApp.getFileById(fid).setTrashed(true);
      return jsonOutput_({ ok: true, media: listMediaFromDrive_() });
    }

    if (action === 'changePassword') {
      const nextPw = String(body.newPassword || '').trim();
      if (nextPw.length < 4) {
        return jsonOutput_({ ok: false, error: 'Password baru minimal 4 karakter.' });
      }
      PropertiesService.getScriptProperties().setProperty('ADMIN_PASSWORD', nextPw);
      return jsonOutput_({ ok: true, message: 'Password berhasil diperbarui.' });
    }

    return jsonOutput_({ ok: false, error: 'Aksi tidak dikenali: ' + action });
  } catch (err) {
    return jsonOutput_({ ok: false, error: err.message });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}
