# 交互式餐厅菜单

《Web 程序设计》课程期末大作业示例项目。

## 已实现功能

- 响应式菜单页面
- 菜品分类筛选与图片展示
- 菜品卡片 CSS 悬停动画
- 购物车添加、数量增减、删除
- 数量与价格实时计算
- localStorage 保存购物车
- 订单表单验证
- 弹窗确认与模拟订单提交

## 目录结构

```text
interactive-restaurant-menu/
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  └─ app.js
├─ assets/
│  └─ images/          # 图片加载失败时使用的本地 SVG 占位图
├─ report-outline.md   # 按老师模板整理的报告写作提纲
└─ README.md
```

## 运行方式

1. 用 VS Code 打开项目文件夹。
2. 安装并启用 Live Server 插件。
3. 右键 `index.html`，选择 “Open with Live Server”。

也可以直接双击 `index.html` 运行，但推荐使用 Live Server。

## 注意

- 菜品照片使用网络图片地址，断网时会自动显示本地 SVG 占位图。
- 本项目为纯前端模拟，不包含真实支付和后端数据库。
