import GUI from "lil-gui";
// 初始视图定位在中国
import { ClusterLayer } from "./ClusterLayer";
import eventBus from '../../../event/eventBus'
Cesium.Camera.DEFAULT_VIEW_RECTANGLE = Cesium.Rectangle.fromDegrees(
  90,
  -20,
  110,
  90
);

//天地图key
const key = "39673271636382067f0b0937ab9a9677";
// const gui = new GUI({ width: 0 });
const params = {
  pixelRange: 40,
  minimumClusterSize: 2,
};

let viewer = null;
let clusterLayer = null;
let eventHandler = null;
let selectGraphic = null;

function initMap(containerViewer) {
  viewer = containerViewer;
  // 初始化鼠标事件
  initClickEvent();
  // addLeftClickfun();
  //gui面板
  // initGui();

  //调试
}
function initGui() {
  let layerFolder = gui.title("样式设置");
  layerFolder
    .add(params, "pixelRange", 20, 200)
    .step(1)
    .onChange(function (value) {
      clusterLayer.updateStyle(params);
    });
  layerFolder
    .add(params, "minimumClusterSize", 2, 10)
    .step(1)
    .onChange(function (value) {
      clusterLayer.updateStyle(params);
    });
}

function addTdtLayer(options) {
  let url = `https://t{s}.tianditu.gov.cn/DataServer?T=${options.type}&x={x}&y={y}&l={z}&tk=${key}`;
  const layerProvider = new Cesium.UrlTemplateImageryProvider({
    url: url,
    subdomains: ["0", "1", "2", "3", "4", "5", "6", "7"],
    tilingScheme: new Cesium.WebMercatorTilingScheme(),
    maximumLevel: 18,
  });
  viewer.imageryLayers.addImageryProvider(layerProvider);
}

function initLayer() {
  clusterLayer = new ClusterLayer();
  viewer.dataSources.add(clusterLayer.layer);
}

function loadClusterData(data, options) {
  clusterLayer.clear();
  clusterLayer.setType(options.type);
  clusterLayer.addDataToLayer(data);
  viewer.flyTo(clusterLayer.layer);
}

function initClickEvent() {
  eventHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
  initLeftClickEvent();
  initMouseMoveEvent();
}

function initLeftClickEvent() {
  eventHandler.setInputAction((e) => {
    const pickedObj = viewer.scene.pick(e.position);
    if (selectGraphic) {
      clusterLayer.setSelectById(selectGraphic.id, false);
      selectGraphic = null;
    }
    if (pickedObj && pickedObj.id) {
 
      if (pickedObj.id instanceof Cesium.Entity) {
        // 水库的点击获取要素信息
        if (pickedObj.id.layer && pickedObj.id.layer.name === "clusterLayer") {
          selectGraphic = pickedObj.id;
          clusterLayer.setSelectById(selectGraphic.id, true);
          let Entity = selectGraphic._props
          eventBus.emit('shuikuClick',Entity)
        }
      } else if (pickedObj.id instanceof Array) {
        // 选中聚合
        if (
          pickedObj.id[0].layer &&
          pickedObj.id[0].layer.name === "clusterLayer"
        ) {

        }
      }
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
}

function initMouseMoveEvent() {
  eventHandler.setInputAction((e) => {
    const pickedObj = viewer.scene.pick(e.endPosition);
    if (pickedObj && pickedObj.id) {
      if (
        pickedObj.id instanceof Cesium.Entity ||
        pickedObj.id instanceof Array
      ) {
        // 改变鼠标状态
        viewer.enableCursorStyle = false;
        viewer._element.style.cursor = "";
        document.body.style.cursor = "pointer";
      }
    } else {
      // 改变鼠标状态
      viewer.enableCursorStyle = true;
      viewer._element.style.cursor = "";
      document.body.style.cursor = "default";
    }
  }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
}

function removeAll() {
  viewer.imageryLayers.removeAll();
}

function destroy() {
  viewer.entities.removeAll();
  viewer.imageryLayers.removeAll();
  viewer.destroy();
}

function removeAllLayer() {
  viewer.entities.removeAll();
  viewer.dataSources.remove(clusterLayer.layer);
  // viewer.imageryLayers.removeAll();
}

export { initMap, loadClusterData, destroy, removeAllLayer, initLayer };
