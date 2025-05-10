
import './style.css';
import { createMap} from './shared'
import { fromLonLat } from 'ol/proj';

const menuActions = {
  map() {
    createMap()
  },
  // 平移
  control() {
    const map = createMap()
    map.getView().setZoom(10)
  },
  // 平移
  pan() {
    const map = createMap()
    const view = map.getView()
    view.setZoom(12)
    view.setCenter(fromLonLat([116.64899, 40.12948]))
  }
}

document.querySelector('#menus').innerHTML = `
<h1 style="font-size:14px;margin-bottom:1em;color:blue">OpenLayer示例</h1>
<h3>地图基本</h3>
<div data-action="map">初始化</div>
<h3>地图操作</h3>
<div data-action="control">缩放</div>
<div data-action="pan">平移</div>
`
const eles = document.querySelector('#menus').querySelectorAll('[data-action]')
for (const ele of eles) {
  ele.addEventListener('click', ()=> {
    const activeEle = document.querySelector('#menus').querySelector('.active')
    if (activeEle) {
      activeEle.classList.toggle('active')
    }
    ele.classList.toggle('active')
    const action = ele.getAttribute('data-action')
    if (menuActions[action]) {
      menuActions[action]()
    }
  })
}

