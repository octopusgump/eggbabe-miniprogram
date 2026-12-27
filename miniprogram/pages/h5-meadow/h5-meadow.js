const config = require('../../config/v2');
const petStore = require('../../utils/pet-store');
const activityAssets = require('../../config/companion-activities-page-assets');
const meadowBridge = require('../../services/meadow-pushers-h5');

const DEV_URL_STORAGE_KEY = 'eggbabe_meadow_h5_url_override';
const SERVE_CMD = 'npx serve h5/meadow-pushers -l 4173';

Page({
  data: {
    src: '',
    loadError: false,
    localDemoEnabled: Boolean(config.localDemoEnabled),
    iconUrl: activityAssets.icons.meadow,
    previewUrlInput: '',
    serveCmd: SERVE_CMD
  },

  onLoad(query) {
    const devOverride = config.localDemoEnabled
      ? String((query && query.url) || this.readDevOverrideUrl() || '').trim()
      : '';
    const baseUrl = devOverride || config.meadowPushersH5Url || '';
    const pet = petStore.getPet();
    const src = meadowBridge.buildMeadowUrl(baseUrl, {
      pet,
      allowLocalHttp: Boolean(config.localDemoEnabled)
    });
    this.setData({
      src,
      loadError: false,
      localDemoEnabled: Boolean(config.localDemoEnabled),
      previewUrlInput: devOverride || config.meadowPushersH5Url || 'http://127.0.0.1:4173/index.html'
    });
  },

  readDevOverrideUrl() {
    try {
      return wx.getStorageSync(DEV_URL_STORAGE_KEY) || '';
    } catch (error) {
      return '';
    }
  },

  onPreviewInput(event) {
    this.setData({ previewUrlInput: (event && event.detail && event.detail.value) || '' });
  },

  onOpenPreviewUrl() {
    if (!config.localDemoEnabled) return;
    const raw = String(this.data.previewUrlInput || '').trim();
    const pet = petStore.getPet();
    const src = meadowBridge.buildMeadowUrl(raw, { pet, allowLocalHttp: true });
    if (!src) {
      wx.showToast({ title: '请输入有效的 https 或本机 localhost 地址', icon: 'none' });
      return;
    }
    try {
      wx.setStorageSync(DEV_URL_STORAGE_KEY, raw);
    } catch (error) {}
    this.setData({ src, loadError: false });
  },

  onCopyServeCmd() {
    wx.setClipboardData({
      data: SERVE_CMD,
      success: () => wx.showToast({ title: '已复制启动命令', icon: 'success' })
    });
  },

  onWebviewError() {
    this.setData({ src: '', loadError: true });
    wx.showToast({ title: '牧场 H5 地址暂时无法打开', icon: 'none' });
  },

  onMessage() {},

  onBack() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack();
      return;
    }
    wx.redirectTo({ url: '/pages/iaa-activities/iaa-activities' });
  }
});
