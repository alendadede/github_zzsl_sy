/*
 * @Description:
 * @Author: maizi
 * @Date: 2022-05-27 11:36:22
 * @LastEditTime: 2024-07-23 16:48:10
 * @LastEditors: maizi
 */
// const merge = require('deepmerge')

import merge from 'deepmerge'

// import carIcon from "@/assets/img/car-icon.png";
// import selectCarIcon from "@/assets/img/car-s-icon.png";
const defaultStyle = {
	pixelRange: 40,
	minimumClusterSize: 2,
	image: './image/blueCircle.svg',
	selectImage: './image/blueCircle.svg',
	scale: 0.7,
	type: 0,
	cluserColors: [
		{
			value: 40,
			color: "rgb(255,0,0)"
		},
		{
			value: 30,
			color: "rgb(255,0,255)"
		},
		{
			value: 20,
			color: "rgb(255,255,0)"
		},
		{
			value: 10,
			color: "rgb(0,255,255)"
		},
		{
			value: 1,
			color: "rgb(0,255,0)"
		}
	]
};
class ClusterLayer {
	constructor(options = {}) {
		this.options = options;
		this.style = merge(defaultStyle, this.options.style || {});
		this.layer = null;
 
		this.cluserCanvasImages = {};
		this.init();
	}
	init() {
		this.layer = new Cesium.CustomDataSource("clusterLayer");
		this.layer.clustering.enabled = true;
		this.layer.clustering.pixelRange = this.style.pixelRange;
		this.layer.clustering.minimumClusterSize = this.style.minimumClusterSize;
		this.setCanvasClusterEvent();
	}
 
	addDataToLayer(data) {
		data.forEach(item => {
			const entity = new Cesium.Entity({
				id: item.id ? item.id : Math.random().toString(36).substring(2),
				props: item,
				position: Cesium.Cartesian3.fromDegrees(item.coords[0], item.coords[1]),
				billboard: {
					image: item.imagepath,
					scale: this.style.scale,
					disableDepthTestDistance: Number.POSITIVE_INFINITY
				}
			});
			entity.layer = this.layer;
			this.layer.entities.add(entity);
		});
	}
	
	setCanvasClusterEvent() {
		this.layer.clustering.clusterEvent.addEventListener((clusteredEntities, feature) => {
			feature.label.show = false;
			feature.layer = this.layer;
			feature.billboard.show = true;
			feature.billboard.id = feature.label.id;
			feature.billboard.verticalOrigin = Cesium.VerticalOrigin.BOTTOM;
			feature.billboard.disableDepthTestDistance = Number.POSITIVE_INFINITY;
			let image = null;
			switch (this.style.type) {
				case 0:
					image = this.getCluserCanvasImage(clusteredEntities.length);
					break;
				case 1:
					image = this.getCluserCanvasImage2(clusteredEntities.length);
					break;
			}
			feature.billboard.image = image;
		});
	}
 
	getCluserCanvasImage(num) {
		if (this.cluserCanvasImages[num]) {
			return this.cluserCanvasImages[num];
		}
		//创建cavas
		let canvas = document.createElement("canvas");
		//canvas大小
		let size = 50;
		canvas.width = canvas.height = size;
		//获取canvas 上下文
		let ctx = canvas.getContext("2d");
		//绘制
		ctx.beginPath();
		ctx.globalAlpha = 0.5;
		(ctx.fillStyle = this.getCluseColor(num)),
			ctx.arc(size / 2, size / 2, size / 2 - 5, 0, 2 * Math.PI),
			ctx.fill(),
			ctx.beginPath(),
			(ctx.globalAlpha = 0.8),
			(ctx.fillStyle = this.getCluseColor(num)),
			ctx.arc(size / 2, size / 2, size / 2 - 10, 0, 2 * Math.PI),
			ctx.fill(),
			(ctx.font = "20px alpht"),
			(ctx.globalAlpha = 1),
			(ctx.fillStyle = "rgb(255,255,255)");
		let offset = size / 2 - (12 * num.toString().length) / 2;
		ctx.fillText(num, offset, size / 2 + 7);
		this.cluserCanvasImages[num] = canvas;
		return canvas;
	}
 
	getCluserCanvasImage2(num) {
		if (this.cluserCanvasImages[num]) {
			return this.cluserCanvasImages[num];
		}
		//创建cavas
		let canvas = document.createElement("canvas");
		//canvas大小
		let size =40;
		canvas.width = canvas.height = size;
		//获取canvas 上下文
		let ctx = canvas.getContext("2d");
		//绘制
		ctx.translate(size / 2, size / 2);
		ctx.fillStyle = this.getCluseColor(num);
 
		const angle = Math.PI / 2;
		const dltAngle = Math.PI / 6;
		let startAngle = 0;
		let endAngle = 0;
		for (let i = 0; i < 3; i++) {
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.globalAlpha = 0.5;
			startAngle = endAngle + dltAngle;
			endAngle = startAngle + angle;
			ctx.arc(0, 0, size / 2 - 5, startAngle, endAngle);
			ctx.closePath();
			ctx.fill();
		}
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.globalAlpha = 1.0;
		ctx.arc(0, 0, size / 4, 0, 2 * Math.PI), ctx.fill();
 
		ctx.translate(-size / 2, -size / 2);
		ctx.font = "20px alpht";
		ctx.globalAlpha = 1;
		ctx.fillStyle = "rgb(255,255,255)";
		let offset = size / 2 - (12 * num.toString().length) / 2;
		ctx.fillText(num, offset, size / 2 + 7);
		this.cluserCanvasImages[num] = canvas;
		return canvas;
	}
 
	getCluseColor(num) {
		for (let i = 0; i < this.style.cluserColors.length; i++) {
			let item = this.style.cluserColors[i];
			if (num >= item.value) {
				return item.color;
			}
		}
	}
 
	updateStyle(style) {
		this.style = merge(this.style, style);
		this.layer.clustering.pixelRange = this.style.pixelRange;
		this.layer.clustering.minimumClusterSize = this.style.minimumClusterSize;
	}
 
	setType(type) {
		this.style.type = type;
	}
 
	setSelectById(id, enabled) {
		if (this.layer) {
			const entity = this.layer.entities.getById(id);	
			entity && (entity.billboard.image = enabled ? this.style.selectImage : this.style.image);
		}
	}
 
	getEntityById(id) {
		const entity = this.layer.entities.getById(id);
		return entity;
	}
 
	clear() {
		this.cluserCanvasImages = {};
		if (this.layer) {
			this.layer.entities.removeAll();
		}
	}
}
 
export { ClusterLayer };