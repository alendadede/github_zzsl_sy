import requestYw from "@/utils/requestYw";

// 根据区域父级ID和层级查询区域数据
export function getAreaDataByPidAndLevel(params) {
  return requestYw({
    url: '/zhuzhou-river-chief-system-business/administrativeDivision/list',
    method: "get",
    params
  });
}

// 防洪一张图模块-实时降水量
export function getRealTimePrecipitationData(data) {
  // return Promise.resolve({
  //       "rainData": [
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "王十万"
  //           },
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "龙潭水库"
  //           },
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "檀木桥"
  //           },
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "明月村"
  //           },
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "板杉"
  //           },
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "神福港"
  //           },
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "白兔潭"
  //           },
  //           {
  //               "rainfallValue": "0.5",
  //               "stationName": "望仙桥水库"
  //           }
  //       ]
  // })
  return requestYw({
    url: '/zhuzhou-data-pbp-business/zhuzhou-data-pbp-business/forecast/large/screen/getRealTimePrecipitationData',
    method: "post",
    data
  });
};

// 防洪一张图模块-气象降雨预报
export function getWeatherForecastData(data) {
  return requestYw({
    url: '/hunan/cityforecast/query',
    method: "post",
    data
  });
};

// 防洪一张图模块-堤坝工情
export function getDamEngineeringSituationData(data = {}) {
  return requestYw({
    url: '/zhuzhou-data-pbp-business/forecast/large/screen/getDamEngineeringSituationData',
    method: "post",
    data
  });
};

// 防洪一张图模块-设备在线率
export function getDeviceOnlineStatisticsData(data = {}) {
  return requestYw({
    url: '/zhuzhou-data-pbp-business/device/online/statistics',
    method: "get"
  });
};

// 防洪一张图模块-河道水情
export function getRiverWaterConditionData(data) {
  return requestYw({
    url: '/zhuzhou-data-pbp-business/forecast/large/screen/getRiverWaterConditionData',
    method: "post",
    data
  });
};

// 防洪一张图模块-水库水情
export function getReservoirWaterConditionData(data) {
  return requestYw({
    url: '/zhuzhou-data-pbp-business/forecast/large/screen/getReservoirWaterConditionData',
    method: "post",
    data
  });
};

// 防洪预警模块-获取天气预警数据
export function getWeatherWarningData(data) {
  return requestYw({
    url: '/zhuzhou-data-pbp-business/warning/large/screen/getWeatherWarningInfo',
    method: "post",
    data
  });
};
