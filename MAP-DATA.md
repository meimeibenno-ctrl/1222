# 交通底圖資料

底圖道路、水域及公園資料來自 [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，依 ODbL 1.0 授權提供。資料經座標投影與線段簡化後存於 `dali-map-data.js`，網站顯示時不需要連線至圖磚服務。

## 更新底圖

使用 Overpass API 查詢下列範圍，將 JSON 回應存為 `dali-map-raw.json`，再執行 `node build-map.cjs`。完成後可移除原始回應檔。

```
[out:json][timeout:60];
(
  way["highway"](24.075,120.665,24.124,120.710);
  way["waterway"](24.075,120.665,24.124,120.710);
  way["natural"="water"](24.075,120.665,24.124,120.710);
  way["leisure"="park"](24.075,120.665,24.124,120.710);
);
out geom;
```

景點與 YouBike 站點座標另存於 `site-updates.js`。站點位置及供應情形可能異動，出發前請查詢官方資訊。
