// request.js —— 网络请求的统一封装
//
// 现在小程序使用的是本地示例数据（见 data/mock.js）。
// 等你以后有了自己的服务器接口，只要把 BASE_URL 改成你的接口地址，
// 再在页面里用 request({ url, method, data }) 就能联网获取真实数据了。

const BASE_URL = ''; // 例如：'https://api.your-domain.com'

/**
 * 发起网络请求，返回一个 Promise
 * @param {object} options { url, method, data, header }
 */
function request({ url, method = 'GET', data = {}, header = {} } = {}) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        'content-type': 'application/json',
        ...header
      },
      success(res) {
        // 这里可以根据后端的返回格式做统一处理
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          reject(res);
        }
      },
      fail(err) {
        reject(err);
      }
    });
  });
}

module.exports = { request, BASE_URL };
