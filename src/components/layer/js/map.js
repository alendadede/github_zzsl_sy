import eventBus from '../../../event/eventBus'

// 加载点位
export function addPoints(viewer, pointArr, pointimg,name) {
  let boatLayer = [];
  let shenhaiPoint = "";
  // if (boatLayer.length != 0) {
  //     boatLayer.forEach(item => {
  //         viewer.entities.remove(item)
  //     })
  // }
  pointArr.forEach((item, i) => {
    console.log(item.lgtd, item.lttd,'item.lgtd, item.lttd')
    boatLayer[i] = viewer.entities.add({
      id: item.id,
      name: name,
      propertiesd:item,
      position: Cesium.Cartesian3.fromDegrees(item.lgtd, item.lttd, 0),
      billboard: {
        // 图像地址，URI或Canvas的属性
        image: pointimg || "/static/img/earth/boat_point.png", // image: item.img,
        // 设置颜色和透明度
        // color: Cesium.Color.WHITE.withAlpha(0.8),
        // 高度（以像素为单位）
        height: 40, // 宽度（以像素为单位）
        width: 45, // 逆时针旋转,表示Billboard绕其原点旋转的角度（弧度）
        // rotation: -(((item.hdg > 360 ? item.cog : item.hdg) * Math.PI) / 180), // rotation:-Cesium.Math.PI_OVER_FOUR *2,
        // 大小是否以米为单位
        sizeInMeters: false, // 相对于坐标的垂直位置
        // verticalOrigin: Cesium.VerticalOrigin.CENTER,
        // 相对于坐标的水平位置
        // horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        // 该属性指定标签在屏幕空间中距此标签原点的像素偏移量
        // pixelOffset: new Cesium.Cartesian2(-7, 0),
        scaleByDistance: new Cesium.NearFarScalar(2000, 1, 100000000, 0.1), // 显示在距相机的距离处的属性，多少区间内是可以显示的
        distanceDisplayCondition: new Cesium.DistanceDisplayCondition(
          0,
          100000000
        ),
        show: true, // 是否显示
        alignedAxis: Cesium.Cartesian3.ZERO, // default
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
      },
      label: {
        text: item.name ? item.name:'',
        show: true,
        font: "10px Source Han Sans CN", //字体样式
        fillColor: Cesium.Color.WHITE, //字体颜色
        backgroundColor: Cesium.Color.fromCssColorString("red").withAlpha(0), //背景颜色
        showBackground: true, //是否显示背景颜色
        style: Cesium.LabelStyle.FILL_AND_OUTLINE, //label样式
        outlineWidth: 3, // verticalOrigin: Cesium.VerticalOrigin.CENTER, //垂直位置
        // horizontalOrigin: Cesium.HorizontalOrigin.LEFT, //水平位置
        pixelOffset: new Cesium.Cartesian2(0, -15), //偏移
      },
      clampToGround: true,
    });
  });
  return boatLayer;
}


export function initPointClickEvent(viewer){
  let eventHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    eventHandler.setInputAction((e) => {
      const pickedObj = viewer.scene.pick(e.position);
      if (pickedObj && pickedObj.id) {
        let selectGraphic = pickedObj.id
       let Entity = selectGraphic._propertiesd
        // 排涝泵
        if(selectGraphic.name =="pailaobeng"){
            eventBus.emit('pailaohbengClick',Entity)
        }else if(selectGraphic.name =="wenti"){
            eventBus.emit('wentiClick',Entity)
        }
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
}


