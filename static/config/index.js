/**
 * 开发环境
 */
;(function () {
  window.SITE_CONFIG = {};
  // api接口请求地址
  window.SITE_CONFIG['baseUrl'] = 'http://192.168.31.85:8066/cvas';
  // window.SITE_CONFIG['baseUrl'] = 'http://42.202.135.66:8030/cvas';
  window.SITE_CONFIG['assetToken'] = '1b0c7d49-2941-5b81-e662-efc9b3cb5fe4';
  window.SITE_CONFIG['imgUrl'] = 'https://42.202.135.66:5003/api';
  // window.SITE_CONFIG['baseUrl'] = 'http://192.168.31.85:8044/cvas';
  //42.202.135.66:8014
  //192.168.31.85:8044
  // cdn地址 = 域名 + 版本号
  window.SITE_CONFIG['domain'] = './'; // 域名
  window.SITE_CONFIG['version'] = '';   // 版本号(年月日时分)
  window.SITE_CONFIG['cdnUrl'] = window.SITE_CONFIG.domain + window.SITE_CONFIG.version;
})();
