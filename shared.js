import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import { fromLonLat } from 'ol/proj';
import { XYZ } from 'ol/source';

const tk = import.meta.env.VITE_TK

let map

export const createMap = () => {
    if (map) {
        // 释放销毁地图实例
        map.dispose()
    }
    map = new Map({
        target: 'map',
        layers: [
            new TileLayer({
                source: new XYZ({
                    tilePixelRatio: 2, // 高清显示适配
                    url: `http://t0.tianditu.gov.cn/vec_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=${tk}`
                })
            }),
            new TileLayer({
                source: new XYZ({
                    url: `http://t0.tianditu.gov.cn/cva_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cva&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=${tk}`,
                }),
            })
        ],
        view: new View({
            center: fromLonLat([116.40769, 39.89945]), // 北京经纬度（不需要转换）
            zoom: 4
        })
    });
    return map
}

