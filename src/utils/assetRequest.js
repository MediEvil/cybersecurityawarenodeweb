import assethttpRequest from './assetHttpRequest'

const request = {
  /**
   * post请求
   * @param url 请求地址
   * @param data 请求参数
   * @param config axios config
   * @returns {Promise<AxiosResponse<any>>}
   */
  post(url, data = {}, config) {
    return assethttpRequest.post(
      assethttpRequest.adornUrl(url),
      assethttpRequest.adornData(data),
      config
    )
  },

  /**
   * get请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config axios config
   * @returns {Promise<AxiosResponse<any>>}
   */
  get(url, params = {}, config) {
    let _params = convertParams(params);
    return assethttpRequest.get(
      `${assethttpRequest.adornUrl(url)}${_params}`,
      config
    )
  },

  /**
   * delete请求
   * @param url 请求地址
   * @param params 请求参数
   * @param config axios config
   * @returns {Promise<AxiosResponse<any>>}
   */
  delete (url, params, config) {
    let _params = convertParams(params)
    return assethttpRequest.delete(`${assethttpRequest.adornUrl(url)}${_params}`, config)
  },

  /**
   * 上传
   * @param url 请求地址
   * @param params 请求参数
   * @returns {*}
   */
  upload (url, params) {
    return assethttpRequest.post(assethttpRequest.adornUrl(url),params)
  },

  /**
   * 导出
   * @param url 请求地址
   * @param params 请求参数
   * @returns {Promise<void>}
   */
  export (url, params = {}) {
    let _params = convertParams(params);
    return assethttpRequest.get(
      `${assethttpRequest.adornUrl(url)}${_params}`, {
        transformRequest: [(params) => getRequest(params)],
        responseType: 'blob'
      }).then(({data}) => {
      const fileName = `${new Date().getTime()}_导出结果.xlsx`
      saveBlob(data, fileName);
    }).catch(r => {
      console.error(r)
      console.error('导出失败')
    })
  },

  /**
   * 下载
   * @param url 请求地址
   * @param filename 文件名
   * @param params 请求参数
   * @returns {Promise<void>}
   */
  download (url, filename, params) {
    console.log('文件下载中')
    let _params = convertParams(params);
    return assethttpRequest.get(`${assethttpRequest.adornUrl(url)}${_params}`, {
      transformRequest: [(params) => getRequest(params)],
      timeout: 3000000,
      responseType: 'blob'
    }).then(({data}) => {
      console.log(data)
      saveBlob(data, filename);
    }).catch(r => {
      console.error(r)
      console.error('下载失败')
    })

  },

}

function saveBlob (content, fileName) {
  const blob = new Blob([content])
  if ('download' in document.createElement('a')) {
    const elink = document.createElement('a')
    elink.download = fileName
    elink.style.display = 'none'
    elink.href = URL.createObjectURL(blob)
    document.body.appendChild(elink)
    elink.click()
    URL.revokeObjectURL(elink.href)
    document.body.removeChild(elink)
  } else {
    navigator.msSaveBlob(blob, fileName)
  }
}

function getRequest(params) {
  let result = ''
  if (Object.is(params, undefined) || Object.is(params, null)) {
    return result;
  }

  Object.keys(params).forEach(key => {
    if (!Object.is(params[key], undefined) && !Object.is(params[key], null)) {
      result += encodeURIComponent(key) + '=' + encodeURIComponent(params[key]) + '&'
    }
  });
  return result
}

function convertParams (data) {
  let _params
  if (Object.is(data, undefined) || Object.is(data, null)) {
    _params = ''
  } else {
    let temp = getRequest(data);
    _params = '?' + temp
  }
  return _params
}
export default request
