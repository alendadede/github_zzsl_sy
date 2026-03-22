import dayjs from 'dayjs'
import * as echarts from 'echarts'
function jiangshuiEchart(data,{xzqy='白石港及上游',xzsj=3}){
  if(!data){
    return {}
  }
  let xData = []
  let seriesData = []

  // data.forEach(element => {
    // xData.push(element.name)
    // seriesData.push(element.value)
  // });
  //当前时间
  let currentDate = dayjs().format('MM/DD hh:00');
  //获取未来一小时的时间
  // console.log(moment().add(1, 'hour').format('MM/DD hh:00'))
  //根据所选未来n小时 生成x轴数据 及对应y轴数据
  for(let i = 0 ; i < xzsj ; i++){
    xData.push(dayjs().add(i, 'hour').format('MM/DDhh:00'))
    seriesData.push(data[i].value)
  }
  const option = {
    legend: {
      data: [xzqy],
      textStyle:{
        color:'#fff'
      }
    },
    grid:{
      // left:'8%',
      // right:'5%',
    },
    tooltip:{
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      axisLabel:{
        formatter: function (params) {
          var str = "";                 // 最终拼接成的字符串
          var paramsLen = params.length;// 获取每项文字的个数
          var len = 5;                  // 每行能显示的字的个数（根据实际情况自己设置）
          var rowNumber = Math.ceil(paramsLen / len); // 换行的话，需要显示几行，向上取整
          if (paramsLen > len) {        //大于设定的len就换行，不大于就不变化
            for (var i = 0; i < rowNumber; i++) {
              var temp = "";            // 表示每一次截取的字符串
              var start = i * len;      // 开始截取的位置
              var end = start + len;    // 结束截取的位置
              if (i == rowNumber - 1) { // 最后一次不换行
                temp = params.substring(start, paramsLen);
              } else {                  // 每一次拼接字符串并换行
                temp = params.substring(start, end) + "\n";
              }
              str += temp;              // 最终拼成的字符串
            }
          } else {                      // 给新的字符串赋值
            str = params;
          }
          return str;                   //返回字符串
        },
        // interval:0,
        color:'#fff'
      },
      data: xData
    },
    yAxis: {
      name:'单位 :  mm',
      nameTextStyle:{
        color:'rgba(255,255,255,0.8)'
      },
      splitLine:{
        lineStyle:{
          type:'dashed'
        }
      },
       axisLabel:{
        color:'#fff',
      },
      type: 'value'
    },
    series: [
      { 
        name:xzqy,
        data: seriesData,
        type: 'line',
        color:'rgba(248, 228, 1, 1)',
        symbolSize:8,
        areaStyle: {
          normal: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                      offset: 0,
                      color: 'rgba(208, 193, 0, 1)'
                  },
                  {
                      offset: 1,
                      color: 'rgba(176, 156, 34, 0)'
                  }
              ], false),
          }
      },
      }
    ]
  }
  return option
}

export default jiangshuiEchart