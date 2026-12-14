# 玄枢号 XUANSHU-1 · 环形星际飞船

原创硬科幻环形星际飞船的参数化设计仓库。造型完全原创(程序化几何生成),
不复制任何受版权保护的官方模型或剧照;美学取冷峻工程感。

## 在线预览(GitHub Pages)

- 外观互动页:`/ship_3d.html`(拖拽环绕 / 滚轮缩放 / 自动旋转)
- 工程剖视页:`/ship_engineering.html`(剖切开/关 / 爆炸视图 / 线框模式 / 中文标注)

## 目录

| 路径 | 说明 |
|---|---|
| `ship_3d.html` | WebGL 外观互动页(单文件零依赖) |
| `ship_engineering.html` | WebGL 工程剖视页(单文件零依赖) |
| `ship_design.md` | 设计说明书:尺寸 / 部件表 / 光照材质 / SDF 集成建议 |
| `build_model.js` | 参数化模型生成脚本(node,零依赖) |
| `model/`(本地生成) | `ship_model.obj` / `.mtl` / `ship_model_exploded.obj` / `ship_model.glb` |

## 3D 模型(可拆解)

`node build_model.js` 生成,与网页渲染逐部件一致:

- **OBJ + MTL**:45 个独立 `o` 组(居住环 / 甲板 / 辐条 / 反应舱 / 燃料罐 /
  乘员舱段 / 屏蔽层 / 散热器 / 引擎舱等),可在 Blender 等 DCC 工具中单独拆解、
  隐藏、赋材质;`ship_model_exploded.obj` 为爆炸排布变体。
- **GLB**:glTF 2.0,每部件一个 node + PBR 材质(含自发光),可直接导入
  Blender / three.js / Windows 3D 查看器。

> 注:模型与渲染图二进制文件体积较大,由脚本本地生成;仓库托管页面与
> 文档,复现命令见上。

## 多视角参考图

无头 Chrome 对 Pages URL 截图采集(机位参数化):

```
ship_3d.html?yaw=2.55&pitch=0.42&dist=162&norot=1&ui=0   # 后侧 3/4,引擎辉光
ship_3d.html?yaw=0&pitch=0.0001&dist=190&norot=1&ui=0    # 端视(环圆)
ship_engineering.html?cut=1&ui=0&lab=1                    # 剖视+标注
ship_engineering.html?cut=1&exp=100&ui=0&lab=0&dist=240   # 爆炸视图
```

## 许可

设计文档与代码以 MIT 许可发布;飞船造型为原创设计。
