function normalizePetId(pet) {
  const raw = pet && (pet.prototype || pet.petId || pet.species || '');
  return raw === '锦鲤' || String(raw).toUpperCase() === 'KOI' || String(raw).toLowerCase() === 'koi'
    ? 'koi'
    : 'yutu';
}

function isValidH5Url(value, options) {
  const raw = String(value || '').trim();
  if (!raw) return false;
  if (/^https:\/\/[^\s/?#]+(?:[/?#]|$)/i.test(raw)) return true;
  const allowLocalHttp = Boolean(options && options.allowLocalHttp);
  if (allowLocalHttp && /^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?(?:[/?#]|$)/i.test(raw)) {
    return true;
  }
  return false;
}

function buildMeadowUrl(baseUrl, options) {
  const opts = options || {};
  if (!isValidH5Url(baseUrl, { allowLocalHttp: Boolean(opts.allowLocalHttp) })) return '';
  const cleaned = String(baseUrl || '').trim().replace(/[?&]+$/, '');
  const pet = normalizePetId(opts.pet || { petId: opts.petId });
  const sep = cleaned.includes('?') ? '&' : '?';
  return `${cleaned}${sep}embed=1&lang=zh&pet=${encodeURIComponent(pet)}`;
}

module.exports = {
  normalizePetId,
  isValidH5Url,
  buildMeadowUrl
};
