// Install only in the spreadsheet linked to the guestbook. Run setupGuestbook once in its editor.
// The public handler never accepts a form URL, destination, visibility flag or extra answers.
function setupGuestbook() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const tab = book.getSheets().find(s => s.getSheetId() === 1566598279);
  const url = tab && tab.getFormUrl();
  if (!url) throw Error('留言分頁沒有連結到 Google 表單。請確認分頁編號。');
  const form = FormApp.openByUrl(url);
  guestFields_(form, book.getId());
  PropertiesService.getScriptProperties().setProperties({
    guestForm: form.getId(), guestBook: book.getId()
  });
}

function guestFields_(form, destination) {
  if (!destination || form.getDestinationId() !== destination ||
      form.collectsEmail() || form.hasLimitOneResponsePerUser() || !form.isAcceptingResponses())
    throw Error('請確認這是開放匿名回覆的住客留言表單。');
  const T = FormApp.ItemType, items = form.getItems();
  const result = ['名字','留言'].map(title => {
    const matches = items.filter(item => item.getTitle().trim() === title);
    if (matches.length !== 1) throw Error('請檢查欄位「'+title+'」。');
    const item = matches[0];
    if (item.getType() === T.PARAGRAPH_TEXT) return item.asParagraphTextItem();
    if (title === '名字' && item.getType() === T.TEXT) return item.asTextItem();
    throw Error('「留言」請使用段落，「名字」請使用簡答或段落。');
  });
  for (const item of items) {
    if (result.some(field => field.getId() === item.getId())) continue;
    if ([T.IMAGE,T.SECTION_HEADER,T.VIDEO].includes(item.getType())) continue;
    if (item.getTitle().trim() === '隱藏' && item.getType() === T.CHECKBOX &&
        !item.asCheckboxItem().isRequired()) continue;
    throw Error('留言表單有其他題目，請先確認回覆流程。');
  }
  return result;
}

function validNote_(name, message, token) {
  if (!/^[a-f0-9]{32}$/.test(token) || !name || name.length > 24 || /[\r\n]/.test(name) ||
      !message || message.length > 8250 || /^[=+\-@]/.test(name) || /^[=+\-@]/.test(message)) return false;
  const tag = message.indexOf('[DGH1:');
  if (tag < 0 || tag > 241 || !message.endsWith(']')) return false;
  const encoded = message.slice(tag+6, -1);
  if (!encoded.length || encoded.length > 8000 || !/^[a-zA-Z0-9+/]+={0,2}$/.test(encoded)) return false;
  const bytes = Utilities.base64Decode(encoded).map(n => n & 255);
  if (!bytes.length || bytes[0] > 3) return false;
  let visible = !!message.slice(0,tag).trim();
  for (let i=1; i<bytes.length;) {
    const ink = bytes[i++];
    if (ink > 7 || bytes[i] === 255) return false;
    if (ink !== 7) visible = true;
    while (i < bytes.length && bytes[i] !== 255) {
      if (i+1 >= bytes.length || bytes[i] > 250 || bytes[i+1] > 150) return false;
      i += 2;
    }
    if (bytes[i++] !== 255) return false;
  }
  return visible;
}

function doPost(e) {
  const json = data => ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
  const fail = () => json({ok:false});
  const lock = LockService.getScriptLock();
  try {
    if (!e || !e.parameter || e.contentLength > 30000) return fail();
    const token = e.parameter.token || '';
    const name = (e.parameter.name || '').trim();
    const message = (e.parameter.message || '').trim();
    if (!validNote_(name, message, token) || !lock.tryLock(5000)) return fail();
    const cache = CacheService.getScriptCache();
    const key = 'dgh-'+token;
    if (cache.get(key)) return json({ok:true,token});
    const bucket = 'minute-'+Math.floor(Date.now()/60000);
    const count = Number(cache.get(bucket) || 0);
    if (count >= 20) return fail();
    const settings = PropertiesService.getScriptProperties();
    const form = FormApp.openById(settings.getProperty('guestForm'));
    const fields = guestFields_(form,settings.getProperty('guestBook'));
    const answer = form.createResponse()
      .withItemResponse(fields[0].createResponse(name))
      .withItemResponse(fields[1].createResponse(message))
      .submit();
    if (!answer.getId()) return fail();
    cache.put(key,'1',21600);
    cache.put(bucket,String(count+1),120);
    return json({ok:true,token});
  } catch (error) {
    return fail();
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

