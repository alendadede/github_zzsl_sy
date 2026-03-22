function jiangshuiEchart(data,legendName=''){
  
  if(data.length<1){
    return {}
  }
  let xData = []
  let seriesData = []
  data.forEach(element => {
    xData.push(element.name)
    seriesData.push(element.value)
  });

  const option = {
    legend: {
      data: [legendName],
      textStyle:{
        color:'#fff'
      }
    },
    tooltip: {
    trigger: 'axis'
  },
    grid:{
      // left:'8%',
      // right:'5%',
      bottom:'12%',
    },
    xAxis: {
      type: 'category',
      axisLabel:{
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
        color:'#fff'
      },
      type: 'value'
    },
    series: [
      { 
        name:legendName,
        data: seriesData,
        type: 'bar',
        barWidth:25,
        color:'rgba(36, 225, 111, 1)',
        symbolSize:8
      }
    ]
  }
  return option
}

export default jiangshuiEchart